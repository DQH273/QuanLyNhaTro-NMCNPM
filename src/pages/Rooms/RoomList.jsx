import { useEffect, useState } from "react";
import { Table, Button, Form, Badge } from "react-bootstrap";
import RoomForm from "./RoomForm";

export default function RoomList() {
  const [rooms, setRooms] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);

  const [keyword, setKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const loadRooms = async () => {
    const data = await window.api.getRooms();
    setRooms(data);
  };

  useEffect(() => {
    loadRooms();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Bạn có chắc muốn xóa phòng này?");

    if (!confirmDelete) return;

    await window.api.deleteRoom(id);

    loadRooms();
  };

  const filteredRooms = rooms.filter((room) => {
    const matchKeyword =
      room.room_code.toLowerCase().includes(keyword.toLowerCase()) ||
      room.room_name.toLowerCase().includes(keyword.toLowerCase());

    const matchStatus = statusFilter === "all" || room.status === statusFilter;

    return matchKeyword && matchStatus;
  });

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="mb-0">Quản lý phòng</h2>

        <Button
          onClick={() => {
            setSelectedRoom(null);
            setShowForm(true);
          }}
        >
          Thêm phòng
        </Button>
      </div>

      <div className="row mb-3">
        <div className="col-md-8">
          <Form.Control
            placeholder="Tìm mã phòng hoặc tên phòng..."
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
            <option value="Trống">Trống</option>
            <option value="Đang thuê">Đang thuê</option>
          </Form.Select>
        </div>
      </div>

      <Table bordered hover>
        <thead>
          <tr>
            <th>STT</th>
            <th>Mã phòng</th>
            <th>Tên phòng</th>
            <th>Giá thuê</th>
            <th>Trạng thái</th>
            <th>Thao tác</th>
          </tr>
        </thead>

        <tbody>
          {filteredRooms.length > 0 ? (
            filteredRooms.map((room, index) => (
              <tr key={room.id}>
                <td>{index + 1}</td>

                <td>{room.room_code}</td>

                <td>{room.room_name}</td>

                <td>{Number(room.price).toLocaleString()} VNĐ</td>

                <td>
                  <Badge bg={room.status === "Trống" ? "success" : "danger"}>
                    {room.status}
                  </Badge>
                </td>

                <td>
                  <Button
                    variant="warning"
                    size="sm"
                    className="me-2"
                    onClick={() => {
                      setSelectedRoom(room);
                      setShowForm(true);
                    }}
                  >
                    Sửa
                  </Button>

                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(room.id)}
                  >
                    Xóa
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="text-center">
                Không có dữ liệu
              </td>
            </tr>
          )}
        </tbody>
      </Table>

      <RoomForm
        show={showForm}
        room={selectedRoom}
        onHide={() => setShowForm(false)}
        onSaved={loadRooms}
      />
    </div>
  );
}
