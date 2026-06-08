import { useEffect, useState } from "react";
import { Button, Table } from "react-bootstrap";
import ContractForm from "./ContractForm";

export default function ContractList() {
  const [contracts, setContracts] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const loadContracts = async () => {
    const data = await window.api.getContracts();
    setContracts(data);
  };

  useEffect(() => {
    loadContracts();
  }, []);

  const handleDelete = async (contract) => {
    const confirmDelete = window.confirm("Bạn có chắc muốn xóa hợp đồng này?");

    if (!confirmDelete) {
      return;
    }

    await window.api.deleteContract(contract);

    loadContracts();
  };

  return (
    <div>
      <div className="d-flex justify-content-between mb-3">
        <h2>Hợp đồng</h2>

        <Button onClick={() => setShowForm(true)}>Tạo hợp đồng</Button>
      </div>

      <Table bordered hover>
        <thead>
          <tr>
            <th>STT</th>
            <th>Khách thuê</th>
            <th>Phòng</th>
            <th>Ngày bắt đầu</th>
            <th>Ngày kết thúc</th>
            <th>Tiền cọc</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {contracts.map((contract, index) => (
            <tr key={contract.id}>
              <td>{index + 1}</td>

              <td>{contract.full_name}</td>

              <td>{contract.room_code}</td>

              <td>{contract.start_date}</td>

              <td>{contract.end_date}</td>

              <td>{Number(contract.deposit).toLocaleString()} VNĐ</td>

              <td>
                <Button
                  size="sm"
                  variant="danger"
                  onClick={() => handleDelete(contract)}
                >
                  Xóa
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <ContractForm
        show={showForm}
        onHide={() => setShowForm(false)}
        onSaved={loadContracts}
      />
    </div>
  );
}
