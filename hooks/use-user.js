import { create } from "zustand";

function getPermissionName(item) {
  if (typeof item === "string") {
    return item;
  }

  return item?.permission?.perm || item?.perm || item?.name || null;
}

function getUserPermissions(user) {
  const rolePermissions = user?.role?.permissions || [];
  const userPermissions = user?.userPermission || [];

  return new Set(
    [...rolePermissions, ...userPermissions]
      .map(getPermissionName)
      .filter(Boolean)
      .map((permission) => permission.toLowerCase()),
  );
}

export const useUser = create((set, get) => ({
  globalUser: null,
  loading: false,
  layoutLoading: true,

  setData: (data) => set({ ...data }),

  checkPermission: (perm = "") => {
    if (!perm || typeof perm !== "string") {
      return false;
    }

    const { globalUser } = get();

    if (!globalUser) {
      return false;
    }

    const rolePerm = (globalUser.rolePerm || globalUser.role?.perm || "").toUpperCase();

    const requiredPermission = perm.trim().toLowerCase();

    if (requiredPermission.toUpperCase() === rolePerm) {
      return true;
    }

    if (requiredPermission === "all") {
      return true;
    }

    if (rolePerm === "ADMIN") {
      return true;
    }

    const userPermissions = getUserPermissions(globalUser);

    if (userPermissions.has(requiredPermission)) {
      return true;
    }

    const [module, action] = requiredPermission.split(".");

    if (module && action !== "management" && userPermissions.has(`${module}.management`)) {
      return true;
    }

    return false;
  },

  getFilteredNavItems: (navItems = []) => {
    const { globalUser, checkPermission } = get();

    if (!globalUser || !Array.isArray(navItems)) {
      return [];
    }

    const hasPermission = (permList = []) => {
      const requiredPermissions = Array.isArray(permList) ? permList : [permList];

      return requiredPermissions.some((permission) => checkPermission(permission));
    };

    const filterItems = (items) => {
      return items.reduce((result, item) => {
        if (Array.isArray(item.subMenu)) {
          const filteredSubMenu = filterItems(item.subMenu);

          if (filteredSubMenu.length > 0) {
            result.push({
              ...item,
              subMenu: filteredSubMenu,
            });
          }

          return result;
        }

        if (hasPermission(item.perm_list)) {
          result.push(item);
        }

        return result;
      }, []);
    };

    return filterItems(navItems);
  },
}));
