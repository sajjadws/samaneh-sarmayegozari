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
      new(id, step = 1, titleQueryStep = "step") {
        return `${this.details(id)}/new?${titleQueryStep}=${step}`;
      },
    },
  },
  panels: {
    user: {
      dashboard: "/user/dashboard",
      notifications: "/notifications",
      projects: {
        myInvestments: "/projects/my-investments",
        myProjects: "/projects/my-projects",
      },
      requests: "/requests",
      tickets: {
        root: "/tickets",
        details(id) {
          return `${this.root}/${id}`;
        },
        create() {
          return `${this.root}/create`;
        },
      },
      wallet: {
        root: "/wallet",
        deposit() {
          return `${this.root}/deposit`;
        },
        withdraw() {
          return `${this.root}/withdraw`;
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
        get roles() {
          return `${this.root}/roles`;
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
