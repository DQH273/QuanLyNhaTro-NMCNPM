const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  send: (channel, data) => ipcRenderer.send(channel, data),
  on: (channel, func) => ipcRenderer.on(channel, func),
  getRooms: () => ipcRenderer.invoke("rooms:getAll"),
  addRoom: (room) => ipcRenderer.invoke("rooms:add", room),
  deleteRoom: (id) => ipcRenderer.invoke("rooms:delete", id),

  updateRoom: (room) => ipcRenderer.invoke("rooms:update", room),

  getTenants: () => ipcRenderer.invoke("tenants:getAll"),

  addTenant: (tenant) => ipcRenderer.invoke("tenants:add", tenant),

  updateTenant: (tenant) => ipcRenderer.invoke("tenants:update", tenant),

  deleteTenant: (id) => ipcRenderer.invoke("tenants:delete", id),

  getContracts: () => ipcRenderer.invoke("contracts:getAll"),

  addContract: (contract) => ipcRenderer.invoke("contracts:add", contract),

  deleteContract: (contract) =>
    ipcRenderer.invoke("contracts:delete", contract),

  getInvoices: () => ipcRenderer.invoke("invoices:getAll"),

  addInvoice: (invoice) => ipcRenderer.invoke("invoices:add", invoice),

  deleteInvoice: (id) => ipcRenderer.invoke("invoices:delete", id),

  payInvoice: (data) => ipcRenderer.invoke("invoices:paid", data),

  getSettings: () => ipcRenderer.invoke("settings:get"),

  getLastInvoiceByContract: (contractId) =>
    ipcRenderer.invoke("invoices:getLastByContract", contractId),

  getSettings: () => ipcRenderer.invoke("settings:get"),

  updateSettings: (settings) => ipcRenderer.invoke("settings:update", settings),

  getDashboardStats: () => ipcRenderer.invoke("dashboard:stats"),

  getPayments: () => ipcRenderer.invoke("payments:getAll"),

  getRevenueByMonth: () => ipcRenderer.invoke("reports:revenueByMonth"),

  getUnpaidInvoices: () => ipcRenderer.invoke("reports:unpaidInvoices"),

  getEmptyRooms: () => ipcRenderer.invoke("reports:emptyRooms"),
});
