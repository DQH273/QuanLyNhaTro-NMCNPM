import { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";

export default function PaymentMethodModal({ show, onHide, onConfirm }) {
  const [paymentMethod, setPaymentMethod] = useState("Tiền mặt");

  const handleConfirm = () => {
    onConfirm(paymentMethod);
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Xác nhận thanh toán</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>
          <Form.Check
            type="radio"
            label="Tiền mặt"
            name="paymentMethod"
            value="Tiền mặt"
            checked={paymentMethod === "Tiền mặt"}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="mb-3"
          />

          <Form.Check
            type="radio"
            label="Chuyển khoản"
            name="paymentMethod"
            value="Chuyển khoản"
            checked={paymentMethod === "Chuyển khoản"}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Hủy
        </Button>

        <Button variant="success" onClick={handleConfirm}>
          Xác nhận
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
