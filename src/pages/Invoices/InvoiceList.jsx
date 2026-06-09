import { useEffect, useState } from "react";
import { Table, Button, Badge, Form } from "react-bootstrap";

import InvoiceForm from "./InvoiceForm";
import InvoiceDetail from "./InvoiceDetail";
import PaymentMethodModal from "./PaymentMethodModal";

export default function InvoiceList() {
  const [invoices, setInvoices] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [showDetail, setShowDetail] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  const [keyword, setKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const [selectedInvoiceId, setSelectedInvoiceId] = useState(null);
  const loadInvoices = async () => {
    const data = await window.api.getInvoices();
    setInvoices(data);
  };

  useEffect(() => {
    loadInvoices();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Bạn có chắc muốn xóa hóa đơn này?");

    if (!confirmDelete) return;

    await window.api.deleteInvoice(id);

    loadInvoices();
  };

  const handlePaymentConfirm = async (paymentMethod) => {
    await window.api.payInvoice({
      id: selectedInvoiceId,
      paymentMethod,
    });

    setShowPaymentModal(false);
    setSelectedInvoiceId(null);

    loadInvoices();
  };

  const filteredInvoices = invoices.filter((invoice) => {
    const fullName = invoice.full_name || "";
    const roomCode = invoice.room_code || "";
    const invoiceMonth = invoice.invoice_month || "";

    const matchKeyword =
      fullName.toLowerCase().includes(keyword.toLowerCase()) ||
      roomCode.toLowerCase().includes(keyword.toLowerCase()) ||
      invoiceMonth.includes(keyword);

    const matchStatus =
      statusFilter === "all" || invoice.status === statusFilter;

    return matchKeyword && matchStatus;
  });

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="mb-0">Hóa đơn</h2>

        <Button onClick={() => setShowForm(true)}>Tạo hóa đơn</Button>
      </div>

      <div className="row mb-3">
        <div className="col-md-8">
          <Form.Control
            placeholder="Tìm khách thuê, phòng hoặc tháng..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </div>

        <div className="col-md-4">
          <Form.Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">Tất cả trạng thái</option>
            <option value="Đã thanh toán">Đã thanh toán</option>
            <option value="Chưa thanh toán">Chưa thanh toán</option>
          </Form.Select>
        </div>
      </div>

      <Table bordered hover>
        <thead>
          <tr>
            <th>STT</th>
            <th>Khách thuê</th>
            <th>Phòng</th>
            <th>Tháng</th>
            <th>Tổng tiền</th>
            <th>Trạng thái</th>
            <th>Thao tác</th>
          </tr>
        </thead>

        <tbody>
          {filteredInvoices.length > 0 ? (
            filteredInvoices.map((invoice, index) => (
              <tr key={invoice.id}>
                <td>{index + 1}</td>

                <td>{invoice.full_name || "Đã xóa khách thuê"}</td>

                <td>{invoice.room_code || "Đã xóa phòng"}</td>

                <td>{invoice.invoice_month}</td>

                <td>{Number(invoice.total_amount).toLocaleString()} VNĐ</td>

                <td>
                  <Badge
                    bg={
                      invoice.status === "Đã thanh toán" ? "success" : "danger"
                    }
                  >
                    {invoice.status}
                  </Badge>
                </td>

                <td>
                  {invoice.status !== "Đã thanh toán" && (
                    <Button
                      size="sm"
                      variant="success"
                      className="me-2"
                      onClick={() => {
                        setSelectedInvoiceId(invoice.id);
                        setShowPaymentModal(true);
                      }}
                    >
                      Thanh toán
                    </Button>
                  )}

                  <Button
                    size="sm"
                    variant="info"
                    className="me-2"
                    onClick={() => {
                      setSelectedInvoice(invoice);
                      setShowDetail(true);
                    }}
                  >
                    Chi tiết
                  </Button>

                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => handleDelete(invoice.id)}
                  >
                    Xóa
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="text-center">
                Không tìm thấy hóa đơn
              </td>
            </tr>
          )}
        </tbody>
      </Table>

      <InvoiceForm
        show={showForm}
        onHide={() => setShowForm(false)}
        onSaved={loadInvoices}
      />

      <InvoiceDetail
        show={showDetail}
        onHide={() => setShowDetail(false)}
        invoice={selectedInvoice}
      />

      <PaymentMethodModal
        show={showPaymentModal}
        onHide={() => setShowPaymentModal(false)}
        onConfirm={handlePaymentConfirm}
      />
    </div>
  );
}
