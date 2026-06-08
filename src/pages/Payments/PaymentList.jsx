import { useEffect, useState } from "react";
import { Table } from "react-bootstrap";

export default function PaymentList() {
  const [payments, setPayments] = useState([]);

  const loadPayments = async () => {
    const data = await window.api.getPayments();
    setPayments(data);
  };

  useEffect(() => {
    loadPayments();
  }, []);

  return (
    <div>
      <h2 className="mb-3">Lịch sử thanh toán</h2>

      <Table bordered hover>
        <thead>
          <tr>
            <th>STT</th>
            <th>Khách thuê</th>
            <th>Phòng</th>
            <th>Số tiền</th>
            <th>Ngày thanh toán</th>
            <th>Phương thức</th>
          </tr>
        </thead>

        <tbody>
          {payments.map((payment, index) => (
            <tr key={payment.id}>
              <td>{index + 1}</td>

              <td>{payment.full_name}</td>

              <td>{payment.room_code}</td>

              <td>{Number(payment.amount).toLocaleString()} VNĐ</td>

              <td>{payment.payment_date}</td>

              <td>{payment.payment_method}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}
