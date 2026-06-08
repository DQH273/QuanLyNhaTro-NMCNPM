import { Modal, Table } from "react-bootstrap";

export default function InvoiceDetail({ show, onHide, invoice }) {
  if (!invoice) return null;

  return (
    <Modal show={show} onHide={onHide} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Chi tiết hóa đơn</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <h5>
          {invoice.full_name} - {invoice.room_code}
        </h5>

        <p>Tháng: {invoice.invoice_month}</p>

        <Table bordered>
          <tbody>
            <tr>
              <td>Tiền phòng</td>
              <td>{Number(invoice.room_fee).toLocaleString()} VNĐ</td>
            </tr>

            <tr>
              <td>
                Điện
                <br />({invoice.electric_old} → {invoice.electric_new})
              </td>

              <td>{Number(invoice.electric_fee).toLocaleString()} VNĐ</td>
            </tr>

            <tr>
              <td>
                Nước
                <br />({invoice.water_old} → {invoice.water_new})
              </td>

              <td>{Number(invoice.water_fee).toLocaleString()} VNĐ</td>
            </tr>

            <tr>
              <td>Chi phí khác</td>

              <td>{Number(invoice.other_fee).toLocaleString()} VNĐ</td>
            </tr>
          </tbody>
        </Table>

        <h4 className="text-success">
          Tổng tiền: {Number(invoice.total_amount).toLocaleString()} VNĐ
        </h4>
      </Modal.Body>
    </Modal>
  );
}
