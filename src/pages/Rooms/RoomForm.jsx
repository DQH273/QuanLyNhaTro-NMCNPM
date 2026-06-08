import { Form, Button, Modal } from "react-bootstrap";
import { useState, useEffect } from "react";

export default function RoomForm({ show, onHide, onSaved, room }) {
  const [roomCode, setRoomCode] = useState("");
  const [roomName, setRoomName] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    if (room) {
      setRoomCode(room.room_code);
      setRoomName(room.room_name);
      setPrice(room.price);
    } else {
      setRoomCode("");
      setRoomName("");
      setPrice("");
    }
  }, [room]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const roomData = {
      room_code: roomCode,
      room_name: roomName,
      price: price,
      status: "Trống",
    };

    try {
      if (room) {
        await window.api.updateRoom({
          ...roomData,
          id: room.id,
        });
      } else {
        await window.api.addRoom(roomData);
      }

      onSaved();
      onHide();
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  return (
    <Modal show={show} onHide={onHide}>
      <Modal.Header closeButton>
        <Modal.Title>{room ? "Cập nhật phòng" : "Thêm phòng"}</Modal.Title>
      </Modal.Header>

      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Mã phòng</Form.Label>
            <Form.Control
              value={roomCode}
              onChange={(e) => setRoomCode(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Tên phòng</Form.Label>
            <Form.Control
              value={roomName}
              onChange={(e) => setRoomName(e.target.value)}
            />
          </Form.Group>

          <Form.Group>
            <Form.Label>Giá thuê</Form.Label>
            <Form.Control
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </Form.Group>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={onHide}>
            Đóng
          </Button>

          <Button type="submit">{room ? "Cập nhật" : "Lưu"}</Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}
