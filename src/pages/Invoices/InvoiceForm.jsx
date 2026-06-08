import { useEffect, useState } from "react";
import { Modal, Form, Button } from "react-bootstrap";

export default function InvoiceForm({ show, onHide, onSaved }) {
  const [contracts, setContracts] = useState([]);

  const [contractId, setContractId] = useState("");
  const [invoiceMonth, setInvoiceMonth] = useState(getPreviousMonth());

  const [roomFee, setRoomFee] = useState(0);
  const [electricOld, setElectricOld] = useState(0);
  const [electricNew, setElectricNew] = useState(0);
  const [electricPrice, setElectricPrice] = useState(3500);

  const [waterOld, setWaterOld] = useState(0);
  const [waterNew, setWaterNew] = useState(0);
  const [waterPrice, setWaterPrice] = useState(15000);
  const [otherFee, setOtherFee] = useState(0);

  useEffect(() => {
    if (show) {
      loadContracts();
    }
  }, [show]);

  const loadContracts = async () => {
    const data = await window.api.getContracts();

    const settings = await window.api.getSettings();

    setElectricPrice(settings.electric_price);
    setWaterPrice(settings.water_price);
    setOtherFee(settings.other_fee);

    setContracts(data);
  };
  const electricFee =
    Math.max(0, Number(electricNew) - Number(electricOld)) *
    Number(electricPrice);

  const waterFee =
    Math.max(0, Number(waterNew) - Number(waterOld)) * Number(waterPrice);
  const totalAmount =
    Number(roomFee) + Number(electricFee) + Number(waterFee) + Number(otherFee);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (Number(electricNew) < Number(electricOld)) {
      alert("Số điện mới không được nhỏ hơn số điện cũ");
      return;
    }

    if (Number(waterNew) < Number(waterOld)) {
      alert("Số nước mới không được nhỏ hơn số nước cũ");
      return;
    }

    try {
      await window.api.addInvoice({
        contract_id: contractId,
        invoice_month: invoiceMonth,

        room_fee: roomFee,

        electric_old: electricOld,
        electric_new: electricNew,
        electric_price: electricPrice,
        electric_fee: electricFee,

        water_old: waterOld,
        water_new: waterNew,
        water_price: waterPrice,
        water_fee: waterFee,

        other_fee: otherFee,

        total_amount: totalAmount,
      });

      onSaved();
      onHide();
    } catch (err) {
      alert(err.message);
    }
  };

  function getPreviousMonth() {
    const now = new Date();

    now.setMonth(now.getMonth() - 1);

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");

    return `${year}-${month}`;
  }
  return (
    <Modal show={show} onHide={onHide}>
      <Modal.Header closeButton>
        <Modal.Title>Tạo hóa đơn</Modal.Title>
      </Modal.Header>

      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Hợp đồng</Form.Label>

            <Form.Select
              value={contractId}
              onChange={async (e) => {
                const selectedId = Number(e.target.value);

                setContractId(selectedId);

                const contract = contracts.find((c) => c.id === selectedId);

                if (contract) {
                  setRoomFee(contract.price);
                }

                const lastInvoice =
                  await window.api.getLastInvoiceByContract(selectedId);

                if (lastInvoice) {
                  setElectricOld(lastInvoice.electric_new);
                  setWaterOld(lastInvoice.water_new);
                } else {
                  setElectricOld(0);
                  setWaterOld(0);
                }
              }}
            >
              <option value="">Chọn hợp đồng</option>

              {contracts.map((contract) => (
                <option key={contract.id} value={contract.id}>
                  {contract.full_name} -{contract.room_code}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Tháng</Form.Label>

            <Form.Control
              type="month"
              value={invoiceMonth}
              onChange={(e) => setInvoiceMonth(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Tiền phòng</Form.Label>

            <Form.Control
              value={`${Number(roomFee).toLocaleString()} VNĐ`}
              readOnly
            />
          </Form.Group>

          <h5 className="mt-3">Tiền điện</h5>

          <Form.Group className="mb-2">
            <Form.Label>Số cũ</Form.Label>
            <Form.Control type="number" value={electricOld} readOnly />
          </Form.Group>

          <Form.Group className="mb-2">
            <Form.Label>Số mới</Form.Label>
            <Form.Control
              type="number"
              value={electricNew}
              onChange={(e) => setElectricNew(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-2">
            <Form.Label>Đơn giá</Form.Label>
            <Form.Control
              type="number"
              value={electricPrice}
              onChange={(e) => setElectricPrice(e.target.value)}
            />
          </Form.Group>

          <div className="text-primary fw-bold">
            Tiền điện: {electricFee.toLocaleString()}
            VNĐ
          </div>

          <h5 className="mt-4">Tiền nước</h5>

          <Form.Group className="mb-2">
            <Form.Label>Số cũ</Form.Label>
            <Form.Control type="number" value={waterOld} readOnly />
          </Form.Group>

          <Form.Group className="mb-2">
            <Form.Label>Số mới</Form.Label>
            <Form.Control
              type="number"
              value={waterNew}
              onChange={(e) => setWaterNew(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-2">
            <Form.Label>Đơn giá</Form.Label>
            <Form.Control
              type="number"
              value={waterPrice}
              onChange={(e) => setWaterPrice(e.target.value)}
            />
          </Form.Group>

          <div className="text-primary fw-bold">
            Tiền nước: {waterFee.toLocaleString()}
            VNĐ
          </div>

          <Form.Group className="mb-3">
            <Form.Label>Chi phí khác</Form.Label>

            <Form.Control value={Number(otherFee).toLocaleString()} readOnly />
          </Form.Group>

          <hr />

          <h4 className="text-success">
            Tổng tiền: {totalAmount.toLocaleString()}
            VNĐ
          </h4>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={onHide}>
            Đóng
          </Button>

          <Button type="submit">Lưu</Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}
