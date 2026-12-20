export const routes = {
  auth: {
    user: {
      login: "/auth/login",
      signUp: "/auth/signup",
      forgotPassword: "/auth/forgot-password",
    },
    admin: {
      login: "/auth/admin/login",
    },
  },
  landing: {
    root: "/",
    investments: {
      root: "/investments",
      details(id) {
        return `${this.root}/${id}`;
      },
      new(id) {
        return `${this.details(id)}/new`;
      },
    },
  },
  panels: {
    user: {
      dashboard: "/user/dashboard",
      notifications: "/notifications",
      projects: {
        myInvestments: "/projects/my-investments",
        myProjects: {
          root: "/projects/my-projects",
          get create() {
            return `${this.root}/create`;
          },
        },
      },
      requests: "/requests",
      tickets: {
        root: "/tickets",
        details(id) {
          return `${this.root}/${id}`;
        },
        get create() {
          return `${this.root}/create`;
        },
      },
      wallet: {
        root: "/wallet",
        get deposit() {
          return `${this.root}/deposit`;
        },
        get withdraw() {
          return `${this.root}/withdraw`;
        },
      },
      profile: {
        root: "/admin/profile",
        detials(id) {
          return `${this.root}/${id}`;
        },
      },
    },
    admin: {
      dashboard: "/admin/dashboard",
      financial: {
        root: "/admin/financial",
        profitReports(id) {
          return `${this.root}/${id}/profit-reports`;
        },
        returnReports(id) {
          return `${this.root}/${id}/return-reports`;
        },
        transactionTracking(id) {
          return `${this.root}/${id}/transaction-tracking`;
        },
      },
      logs: "/admin/logs",
      notifications: "/admin/notifications",
      projects: "/admin/projects",
      reports: "/admin/reports",
      settings: {
        root: "/admin/settings",
        roles: {
          get root() {
            return `${routes.panels.admin.settings.root}/rolls`;
          },
          details(id) {
            return `${this.root()}/${id}`;
          },
        },
        get staff() {
          return `${this.root}/staff`;
        },
      },
      tickets: {
        root: "/admin/tickets",
        details(id) {
          return `${this.root}/${id}`;
        },
      },
      users: "/admin/users",
    },
  },
};
