import { useUser } from "@/hooks/use-user";

const handleCheck = (perm = "") => {
  if (!perm) return false;

  return useUser.getState().checkPermission(perm);
};

// Projects
export const canManageProject = () => handleCheck("projects.management");
export const canViewProject = () => handleCheck("projects.read");
export const canCreateProject = () => handleCheck("projects.create");
export const canUpdateProject = () => handleCheck("projects.update");
export const canDeleteProject = () => handleCheck("projects.delete");

// Staff
export const canManageStaff = () => handleCheck("staff.management");
export const canViewStaff = () => handleCheck("staff.read");
export const canCreateStaff = () => handleCheck("staff.create");
export const canUpdateStaff = () => handleCheck("staff.update");
export const canDeleteStaff = () => handleCheck("staff.delete");

// Finance
export const canManageFinance = () => handleCheck("finance.management");
export const canViewFinance = () => handleCheck("finance.read");
export const canCreateFinance = () => handleCheck("finance.create");
export const canUpdateFinance = () => handleCheck("finance.update");
export const canDeleteFinance = () => handleCheck("finance.delete");

// Tickets
export const canManageTicket = () => handleCheck("tickets.management");
export const canViewTicket = () => handleCheck("tickets.read");
export const canCreateTicket = () => handleCheck("tickets.create");
export const canUpdateTicket = () => handleCheck("tickets.update");
export const canDeleteTicket = () => handleCheck("tickets.delete");

// Reports
export const canManageReport = () => handleCheck("reports.management");
export const canViewReport = () => handleCheck("reports.read");
export const canCreateReport = () => handleCheck("reports.create");
export const canUpdateReport = () => handleCheck("reports.update");
export const canDeleteReport = () => handleCheck("reports.delete");

// Users
export const canManageUser = () => handleCheck("users.management");
export const canViewUser = () => handleCheck("users.read");
export const canCreateUser = () => handleCheck("users.create");
export const canUpdateUser = () => handleCheck("users.update");
export const canDeleteUser = () => handleCheck("users.delete");

// Requests
export const canManageRequest = () => handleCheck("requests.management");
export const canViewRequest = () => handleCheck("requests.read");
export const canCreateRequest = () => handleCheck("requests.create");
export const canUpdateRequest = () => handleCheck("requests.update");
export const canDeleteRequest = () => handleCheck("requests.delete");

// Logs
export const canManageLog = () => handleCheck("logs.management");
export const canViewLog = () => handleCheck("logs.read");
