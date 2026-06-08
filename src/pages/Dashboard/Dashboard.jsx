import { useEffect, useState } from "react";
import { Row, Col, Card } from "react-bootstrap";

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const data = await window.api.getDashboardStats();
    setStats(data);
  };

  if (!stats) {
    return <div>Đang tải...</div>;
  }

  return (
    <>
      <h2 className="mb-4">Dashboard</h2>

      <Row className="g-3">
        <Col md={4}>
          <Card bg="primary" text="white" className="h-100 shadow-sm">
            <Card.Body className="d-flex flex-column justify-content-center text-center">
              <h5>Tổng số phòng</h5>
              <h1>{stats.totalRooms}</h1>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card bg="success" text="white" className="h-100 shadow-sm">
            <Card.Body className="d-flex flex-column justify-content-center text-center">
              <h5>Phòng đang thuê</h5>
              <h1>{stats.rentedRooms}</h1>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card bg="info" text="white" className="h-100 shadow-sm">
            <Card.Body className="d-flex flex-column justify-content-center text-center">
              <h5>Phòng trống</h5>
              <h1>{stats.emptyRooms}</h1>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card bg="warning" className="h-100 shadow-sm">
            <Card.Body className="d-flex flex-column justify-content-center text-center">
              <h5>Khách thuê</h5>
              <h1>{stats.totalTenants}</h1>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card bg="secondary" text="white" className="h-100 shadow-sm">
            <Card.Body className="d-flex flex-column justify-content-center text-center">
              <h5>Hợp đồng</h5>
              <h1>{stats.totalContracts}</h1>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card bg="danger" text="white" className="h-100 shadow-sm">
            <Card.Body className="d-flex flex-column justify-content-center text-center">
              <h5>Hóa đơn chưa thanh toán</h5>
              <h1>{stats.unpaidInvoices}</h1>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
}
