import { useEffect, useState } from "react";
import { Row, Col, Card, Table } from "react-bootstrap";

export default function ReportList() {
  const [revenues, setRevenues] = useState([]);
  const [unpaidInvoices, setUnpaidInvoices] = useState([]);
  const [emptyRooms, setEmptyRooms] = useState([]);

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    const revenueData = await window.api.getRevenueByMonth();
    const unpaidData = await window.api.getUnpaidInvoices();
    const emptyRoomData = await window.api.getEmptyRooms();

    setRevenues(revenueData);
    setUnpaidInvoices(unpaidData);
    setEmptyRooms(emptyRoomData);
  };

  const totalRevenue = revenues.reduce(
    (sum, item) => sum + Number(item.revenue),
    0,
  );

  return (
    <div>
      <h2 className="mb-4">Báo cáo thống kê</h2>

      <Row className="mb-4">
        <Col md={4}>
          <Card bg="success" text="white" className="h-100">
            <Card.Body className="d-flex flex-column justify-content-center text-center">
              <h5>Tổng doanh thu</h5>

              <h3>{totalRevenue.toLocaleString()} VNĐ</h3>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card bg="warning" className="h-100">
            <Card.Body className="d-flex flex-column justify-content-center text-center">
              <h5>Hóa đơn chưa thanh toán</h5>

              <h3>{unpaidInvoices.length}</h3>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card bg="info" text="white" className="h-100">
            <Card.Body className="d-flex flex-column justify-content-center text-center">
              <h5>Phòng trống</h5>

              <h3>{emptyRooms.length}</h3>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card className="mb-4">
        <Card.Header>
          <strong>Doanh thu theo tháng</strong>
        </Card.Header>

        <Card.Body>
          <Table bordered hover>
            <thead>
              <tr>
                <th>Tháng</th>
                <th>Doanh thu</th>
              </tr>
            </thead>

            <tbody>
              {revenues.map((item) => (
                <tr key={item.invoice_month}>
                  <td>{item.invoice_month}</td>

                  <td>{Number(item.revenue).toLocaleString()} VNĐ</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      <Card className="mb-4">
        <Card.Header>
          <strong>Hóa đơn chưa thanh toán</strong>
        </Card.Header>

        <Card.Body>
          <Table bordered hover>
            <thead>
              <tr>
                <th>Khách thuê</th>
                <th>Phòng</th>
                <th>Tháng</th>
                <th>Số tiền</th>
              </tr>
            </thead>

            <tbody>
              {unpaidInvoices.map((invoice) => (
                <tr key={invoice.id}>
                  <td>{invoice.full_name}</td>

                  <td>{invoice.room_code}</td>

                  <td>{invoice.invoice_month}</td>

                  <td>{Number(invoice.total_amount).toLocaleString()} VNĐ</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      <Card>
        <Card.Header>
          <strong>Danh sách phòng trống</strong>
        </Card.Header>

        <Card.Body>
          <Table bordered hover>
            <thead>
              <tr>
                <th>Mã phòng</th>
                <th>Tên phòng</th>
                <th>Giá thuê</th>
              </tr>
            </thead>

            <tbody>
              {emptyRooms.map((room) => (
                <tr key={room.id}>
                  <td>{room.room_code}</td>

                  <td>{room.room_name}</td>

                  <td>{Number(room.price).toLocaleString()} VNĐ</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </div>
  );
}
