export const sidebarItems = {
  SUPER_ADMIN: [
    { path: "/dashboard", label: "Dashboard", icon: "MdDashboard" },
    { path: "/users", label: "User Management", icon: "MdPeople" },
    { path: "/tax-slab", label: "Tax Slab", icon: "MdPayments" },
    { path: "/statutory", label: "Statutory Config", icon: "MdGavel" },
    { path: "/run-payroll", label: "Run Payroll", icon: "MdAttachMoney" },
    { path: "/add-employee", label: "Add Employee", icon: "MdPersonAdd"}
  ],

  HR_ADMIN: [
    { path: "/dashboard", label: "Dashboard", icon: "MdDashboard" },
    { path: "/run-payroll", label: "Run Payroll", icon: "MdAttachMoney" }
  ],

  PAYROLL_ADMIN: [
    { path: "/dashboard", label: "Dashboard", icon: "MdDashboard" },
    { path: "/run-payroll", label: "Run Payroll", icon: "MdAttachMoney" },
    { path: "/payroll-history", label: "Payroll History", icon: "MdHistory" }
  ],

  EMPLOYEE: [
    { path: "/dashboard", label: "Dashboard", icon: "MdDashboard" },
    { path: "/payroll-history", label: "Payroll History", icon: "MdHistory" }
  ]
};
