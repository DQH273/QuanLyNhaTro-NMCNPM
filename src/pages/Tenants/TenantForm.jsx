import { useState, useEffect } from "react";
import { Modal, Form, Button } from "react-bootstrap";

export default function TenantForm({ show, onHide, onSaved, tenant }) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [cccd, setCccd] = useState("");
  const [address, setAddress] = useState("");
  const [roomId, setRoomId] = useState("");

  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    loadRooms();
  }, []);

  const loadRooms = async () => {
    const data = await window.api.getRooms();
    setRooms(data);
  };

  useEffect(() => {
    if (tenant) {
      setFullName(tenant.full_name);
      setPhone(tenant.phone);
      setCccd(tenant.cccd);
      setAddress(tenant.address);
      setRoomId(tenant.room_id || "");
    } else {
      setFullName("");
      setPhone("");
      setCccd("");
      setAddress("");
      setRoomId("");
    }
  }, [tenant]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const tenantData = {
      full_name: fullName,
      phone,
      cccd,
      address,
      room_id: roomId,
    };

    if (tenant) {
      await window.api.updateTenant({
        ...tenantData,
        id: tenant.id,
      });
    } else {
      await window.api.addTenant(tenantData);
    }

    onSaved();
    onHide();
  };

  return (
    <Modal show={show} onHide={onHide}>
      <Modal.Header closeButton>
        <Modal.Title>
          {tenant ? "Cập nhật khách thuê" : "Thêm khách thuê"}
        </Modal.Title>
      </Modal.Header>

      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Họ tên</Form.Label>
            <Form.Control
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Số điện thoại</Form.Label>
            <Form.Control
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>CCCD</Form.Label>
            <Form.Control
              value={cccd}
              onChange={(e) => setCccd(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Địa chỉ</Form.Label>
            <Form.Control
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </Form.Group>

          <Form.Group>
            <Form.Label>Phòng thuê</Form.Label>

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
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={onHide}>
            Đóng
          </Button>

          <Button type="submit">{tenant ? "Cập nhật" : "Lưu"}</Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}
