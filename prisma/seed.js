require("dotenv").config();

const { hashPassword } = require("better-auth/crypto");
const { prismadb } = require("./prismadb");

const MODULES = [
  { perm: "projects", title: "پروژه‌ها" },
  { perm: "staff", title: "کارمندان" },
  { perm: "finance", title: "امور مالی" },
  { perm: "tickets", title: "تیکت‌های پشتیبانی" },
  { perm: "reports", title: "گزارش‌ها" },
  { perm: "users", title: "کاربران" },
  { perm: "requests", title: "درخواست‌ها" },
  { perm: "logs", title: "لاگ‌ها" },
];

const ACTIONS = [
  { perm: "read", title: "مشاهده" },
  { perm: "create", title: "ایجاد" },
  { perm: "update", title: "ویرایش" },
  { perm: "delete", title: "حذف" },
];

const PERMISSIONS = MODULES.flatMap((module) => {
  const actions = module.perm === "logs" ? ACTIONS.filter((action) => action.perm === "read") : ACTIONS;

  return actions.map((action) => ({
    perm: `${module.perm}.${action.perm}`,
    title: `${action.title} ${module.title}`,
  }));
});

async function upsertRole({ perm, title, description }) {
  return prismadb.role.upsert({
    where: { perm },
    update: {
      title,
      description,
    },
    create: {
      perm,
      title,
      description,
    },
  });
}

async function syncRolePermissions(roleId, permissions) {
  await prismadb.rolePermission.deleteMany({
    where: {
      roleId,
    },
  });

  if (permissions.length === 0) return;

  await prismadb.rolePermission.createMany({
    data: permissions.map((permission) => ({
      roleId,
      permissionId: permission.id,
    })),
    skipDuplicates: true,
  });
}

async function upsertTestUser({ name, username, email, phoneNumber, role, hashedPassword }) {
  let user = await prismadb.user.findUnique({
    where: {
      username,
    },
  });

  const phoneUser = await prismadb.user.findUnique({
    where: {
      phoneNumber,
    },
  });

  if (phoneUser && phoneUser.id !== user?.id) {
    throw new Error(`Phone number ${phoneNumber} already belongs to another user.`);
  }

  const userData = {
    name,
    username,
    email,
    emailVerified: true,
    phoneNumber,
    phoneNumberVerified: true,
    roleId: role.id,
    rolePerm: role.perm,
    registrationCompleted: true,
  };

  if (user) {
    user = await prismadb.user.update({
      where: {
        id: user.id,
      },
      data: userData,
    });

    console.log(`User updated: ${username}`);
  } else {
    user = await prismadb.user.create({
      data: userData,
    });

    console.log(`User created: ${username}`);
  }

  const account = await prismadb.account.findFirst({
    where: {
      userId: user.id,
      providerId: "credential",
    },
  });

  if (account) {
    await prismadb.account.update({
      where: {
        id: account.id,
      },
      data: {
        accountId: user.id,
        password: hashedPassword,
      },
    });
  } else {
    await prismadb.account.create({
      data: {
        userId: user.id,
        accountId: user.id,
        providerId: "credential",
        password: hashedPassword,
      },
    });
  }

  console.log(`Credentials configured: ${username}`);

  return user;
}

async function main() {
  console.log("Starting database seed...");

  for (const permission of PERMISSIONS) {
    await prismadb.permission.upsert({
      where: {
        perm: permission.perm,
      },
      update: {
        title: permission.title,
      },
      create: permission,
    });
  }

  console.log("Permissions created successfully");

  const allPermissions = await prismadb.permission.findMany({
    where: {
      perm: {
        in: PERMISSIONS.map((permission) => permission.perm),
      },
    },
    select: {
      id: true,
      perm: true,
    },
  });

  if (allPermissions.length !== PERMISSIONS.length) {
    throw new Error("Some permissions could not be created or retrieved.");
  }

  const readPermissions = allPermissions.filter((permission) => permission.perm.endsWith(".read"));

  const adminRole = await upsertRole({
    perm: "ADMIN",
    title: "ادمین",
    description: "دسترسی کامل به تمامی بخش‌های سامانه",
  });

  const operatorRole = await upsertRole({
    perm: "OPERATOR",
    title: "اپراتور",
    description: "دسترسی کامل به تمام بخش‌های سامانه",
  });

  const supervisorRole = await upsertRole({
    perm: "SUPERVISOR",
    title: "ناظر",
    description: "دسترسی فقط برای مشاهده بخش‌های سامانه",
  });

  await upsertRole({
    perm: "USER",
    title: "کاربر",
    description: "کاربر سایت",
  });

  console.log("Roles created successfully");

  await syncRolePermissions(adminRole.id, allPermissions);

  await syncRolePermissions(operatorRole.id, allPermissions);

  await syncRolePermissions(supervisorRole.id, readPermissions);

  console.log("Role permissions assigned successfully");

  const hashedPassword = await hashPassword("admin123");

  await upsertTestUser({
    name: "ادمین سایت",
    username: "admin",
    email: "admin@gmail.com",
    phoneNumber: "09012345678",
    role: adminRole,
    hashedPassword,
  });

  await upsertTestUser({
    name: "ناظر سامانه",
    username: "supervisor",
    email: "supervisor@example.com",
    phoneNumber: "09012345679",
    role: supervisorRole,
    hashedPassword,
  });

  await upsertTestUser({
    name: "اپراتور سامانه",
    username: "operator",
    email: "operator@example.com",
    phoneNumber: "09012345670",
    role: operatorRole,
    hashedPassword,
  });

  console.log("----------------------------------------");
  console.log("Database seeding completed successfully");
  console.log("----------------------------------------");
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prismadb.$disconnect();
  });
