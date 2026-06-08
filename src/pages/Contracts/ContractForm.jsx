import { useEffect, useState } from "react";
import { Modal, Form, Button } from "react-bootstrap";

export default function ContractForm({ show, onHide, onSaved }) {
  const [tenants, setTenants] = useState([]);
  const [rooms, setRooms] = useState([]);

  const [tenantId, setTenantId] = useState("");
  const [roomId, setRoomId] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [deposit, setDeposit] = useState("");

  useEffect(() => {
    if (show) {
      loadData();
    }
  }, [show]);

  const loadData = async () => {
    const tenantData = await window.api.getTenants();
    const roomData = await window.api.getRooms();
    const contractData = await window.api.getContracts();

    const rentedTenantIds = contractData.map((contract) => contract.tenant_id);

    const availableTenants = tenantData.filter(
      (tenant) => !rentedTenantIds.includes(tenant.id),
    );

    setTenants(availableTenants);

    setRooms(roomData.filter((room) => room.status === "Trống"));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    await window.api.addContract({
      tenant_id: tenantId,
      room_id: roomId,
      start_date: startDate,
      end_date: endDate,
      deposit: deposit,
    });

    onSaved();
    onHide();
  };

  return (
    <Modal show={show} onHide={onHide}>
      <Modal.Header closeButton>
        <Modal.Title>Tạo hợp đồng</Modal.Title>
      </Modal.Header>

      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Khách thuê</Form.Label>

            <Form.Select
              value={tenantId}
              onChange={(e) => setTenantId(e.target.value)}
            >
              <option value="">Chọn khách thuê</option>

              {tenants.map((tenant) => (
                <option key={tenant.id} value={tenant.id}>
                  {tenant.full_name}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Phòng</Form.Label>

            <Form.Select
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
            >
              <option value="">Chọn phòng</option>

              {rooms.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.room_code}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Ngày bắt đầu</Form.Label>

            <Form.Control
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Ngày kết thúc</Form.Label>

            <Form.Control
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </Form.Group>

          <Form.Group>
            <Form.Label>Tiền cọc</Form.Label>

            <Form.Control
              type="number"
              value={deposit}
              onChange={(e) => setDeposit(e.target.value)}
            />
          </Form.Group>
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
