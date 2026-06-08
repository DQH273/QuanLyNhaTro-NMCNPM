import { useEffect, useState } from "react";
import { Button, Table, Form } from "react-bootstrap";
import TenantForm from "./TenantForm";

export default function TenantList() {
  const [tenants, setTenants] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedTenant, setSelectedTenant] = useState(null);
  const [keyword, setKeyword] = useState("");

  const loadTenants = async () => {
    const data = await window.api.getTenants();
    setTenants(data);
  };

  useEffect(() => {
    loadTenants();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Bạn có chắc muốn xóa khách thuê này?",
    );

    if (!confirmDelete) return;

    await window.api.deleteTenant(id);
    loadTenants();
  };

  const filteredTenants = tenants.filter(
    (tenant) =>
      tenant.full_name.toLowerCase().includes(keyword.toLowerCase()) ||
      tenant.phone?.includes(keyword) ||
      tenant.cccd?.includes(keyword),
  );

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="mb-0">Khách thuê</h2>

        <Button
          onClick={() => {
            setSelectedTenant(null);
            setShowForm(true);
          }}
        >
          Thêm khách
        </Button>
      </div>

      <Form.Control
        className="mb-3"
        placeholder="Tìm theo họ tên, số điện thoại hoặc CCCD..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />

      <Table bordered hover>
        <thead>
          <tr>
            <th>STT</th>
            <th>Họ tên</th>
            <th>SĐT</th>
            <th>CCCD</th>
            <th>Địa chỉ</th>
            <th>Phòng</th>
            <th>Thao tác</th>
          </tr>
        </thead>

        <tbody>
          {filteredTenants.length > 0 ? (
            filteredTenants.map((tenant, index) => (
              <tr key={tenant.id}>
                <td>{index + 1}</td>

                <td>{tenant.full_name}</td>

                <td>{tenant.phone}</td>

                <td>{tenant.cccd}</td>

                <td>{tenant.address}</td>

                <td>{tenant.room_code || "-"}</td>

                <td>
                  <Button
                    variant="warning"
                    size="sm"
                    className="me-2"
                    onClick={() => {
                      setSelectedTenant(tenant);
                      setShowForm(true);
                    }}
                  >
                    Sửa
                  </Button>

                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(tenant.id)}
                  >
                    Xóa
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="text-center">
                Không tìm thấy khách thuê
              </td>
            </tr>
          )}
        </tbody>
      </Table>

      <TenantForm
        show={showForm}
        tenant={selectedTenant}
        onHide={() => setShowForm(false)}
        onSaved={loadTenants}
      />
    </div>
  );
}
