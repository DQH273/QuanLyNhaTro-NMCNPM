import { HashRouter, Routes, Route } from "react-router-dom";
import { Container } from "react-bootstrap";
import MainLayout from "./layouts/MainLayout";

import Dashboard from "./pages/Dashboard/Dashboard";
import RoomList from "./pages/Rooms/RoomList";
import ContractList from "./pages/Contracts/ContractList";
import InvoiceList from "./pages/Invoices/InvoiceList";
import PaymentList from "./pages/Payments/PaymentList";
import ReportList from "./pages/Reports/ReportList";
import TenantList from "./pages/Tenants/TenantList";
import SettingsPage from "./pages/Settings/SettingsPage";

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />

          <Route path="rooms" element={<RoomList />} />
          <Route path="contracts" element={<ContractList />} />
          <Route path="invoices" element={<InvoiceList />} />
          <Route path="payments" element={<PaymentList />} />
          <Route path="reports" element={<ReportList />} />
          <Route path="tenants" element={<TenantList />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;
