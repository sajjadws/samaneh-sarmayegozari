require("dotenv").config();
const { hashPassword } = require("better-auth/crypto");
const { prismadb } = require("./prismadb");

const PERMISSIONS = [
  { perm: "users.read", title: "مشاهده کاربران" },
  { perm: "users.create", title: "ایجاد کاربر" },
  { perm: "users.update", title: "ویرایش کاربر" },
  { perm: "users.delete", title: "حذف کاربر" },

  { perm: "projects.read", title: "مشاهده پروژه‌ها" },
  { perm: "projects.create", title: "ایجاد پروژه" },
  { perm: "projects.update", title: "ویرایش پروژه" },
  { perm: "projects.delete", title: "حذف پروژه" },

  { perm: "roles.read", title: "مشاهده نقش‌ها" },
  { perm: "roles.create", title: "ایجاد نقش" },
  { perm: "roles.update", title: "ویرایش نقش" },
  { perm: "roles.delete", title: "حذف نقش" },
  { perm: "roles.assign", title: "اختصاص نقش به کاربر" },

  { perm: "permissions.read", title: "مشاهده دسترسی‌ها" },
  { perm: "permissions.create", title: "ایجاد دسترسی" },
  { perm: "permissions.update", title: "ویرایش دسترسی" },
  { perm: "permissions.delete", title: "حذف دسترسی" },

  { perm: "test.read", title: "مشاهده تست‌ها" },
  { perm: "test.create", title: "ایجاد تست" },
  { perm: "test.update", title: "ویرایش تست" },
  { perm: "test.delete", title: "حذف تست" },
];

async function main() {
  console.log("Starting database seed...");

  for (const permission of PERMISSIONS) {
    await prismadb.permission.upsert({
      where: { perm: permission.perm },
      update: { title: permission.title },
      create: permission,
    });
  }

  console.log("Permissions created");

  const allPermissions = await prismadb.permission.findMany({
    select: { id: true },
  });

  const adminRole = await prismadb.role.upsert({
    where: { perm: "ADMIN" },
    update: { title: "ادمین" },
    create: {
      perm: "ADMIN",
      title: "ادمین",
      description: "دسترسی کامل به تمامی محتوای سایت",
    },
  });

  await prismadb.role.upsert({
    where: { perm: "USER" },
    update: { title: "کاربر" },
    create: {
      perm: "USER",
      title: "کاربر",
      description: "کاربر سایت",
    },
  });

  await prismadb.rolePermission.createMany({
    data: allPermissions.map((permission) => ({
      roleId: adminRole.id,
      permissionId: permission.id,
    })),
    skipDuplicates: true,
  });

  console.log("ADMIN role created and permissions assigned");

  // Admin information
  const adminPhoneNumber = "09012345678";
  const adminPassword = "admin123";

  // Find admin
  let admin = await prismadb.user.findUnique({
    where: { phoneNumber: adminPhoneNumber },
  });

  // Create admin if not exists
  if (!admin) {
    admin = await prismadb.user.create({
      data: {
        name: "ادمین سایت",
        email: "admin@gmail.com",
        emailVerified: true,
        username: "admin",
        phoneNumber: adminPhoneNumber,
        phoneNumberVerified: true,
        roleId: adminRole.id,
        rolePerm: adminRole.perm,
        registrationCompleted: true,
      },
    });

    console.log("ADMIN user created");
  }

  // Update admin information
  admin = await prismadb.user.update({
    where: { id: admin.id },
    data: {
      roleId: adminRole.id,
      rolePerm: adminRole.perm,
      phoneNumberVerified: true,
      registrationCompleted: true,
    },
  });

  // Generate password hash
  const hashedPassword = await hashPassword(adminPassword);

  // Find credential account
  const account = await prismadb.account.findFirst({
    where: {
      userId: admin.id,
      providerId: "credential",
    },
  });

  // Create or repair credential account
  if (account) {
    await prismadb.account.update({
      where: { id: account.id },
      data: {
        accountId: admin.id,
        password: hashedPassword,
      },
    });
  } else {
    await prismadb.account.create({
      data: {
        userId: admin.id,
        accountId: admin.id,
        providerId: "credential",
        password: hashedPassword,
      },
    });
  }

  console.log("ADMIN user created/updated successfully");
}

console.log("Database seeding completed");

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prismadb.$disconnect();
  });
