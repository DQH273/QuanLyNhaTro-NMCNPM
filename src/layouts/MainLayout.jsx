import "./MainLayout.css";

import { Container, Row, Col } from "react-bootstrap";
import { Link, Outlet } from "react-router-dom";
import { FaCog } from "react-icons/fa";
import {
  FaHome,
  FaDoorOpen,
  FaUsers,
  FaFileContract,
  FaFileInvoiceDollar,
  FaMoneyBill,
  FaChartBar,
} from "react-icons/fa";

export default function MainLayout() {
  return (
    <Container fluid>
      <Row>
        <Col md={3} className="sidebar text-white p-3">
          <div className="logo">NHÀ TRỌ</div>

          <Link to="/">
            <FaHome size={20} />
            <span>Dashboard</span>
          </Link>

          <Link to="/rooms">
            <FaDoorOpen size={20} />
            <span>Quản lý phòng</span>
          </Link>

          <Link to="/tenants">
            <FaUsers size={20} />
            <span>Khách thuê</span>
          </Link>

          <Link to="/contracts">
            <FaFileContract size={20} />
            <span>Hợp đồng</span>
          </Link>

          <Link to="/invoices">
            <FaFileInvoiceDollar size={20} />
            <span>Hóa đơn</span>
          </Link>

          <Link to="/payments">
            <FaMoneyBill size={20} />
            <span>Thanh toán</span>
          </Link>

          <Link to="/reports">
            <FaChartBar size={20} />
            <span>Báo cáo</span>
          </Link>

          <Link to="/settings">
            <FaCog size={20} />
            <span>Cài đặt</span>
          </Link>
        </Col>

        <Col md={9}>
          <div className="bg-white shadow-sm p-3 mb-3">
            <h5>Hệ thống quản lý nhà trọ</h5>
          </div>

          <div className="p-3">
            <Outlet />
          </div>
        </Col>
      </Row>
    </Container>
  );
}
