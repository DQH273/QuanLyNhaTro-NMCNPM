import { useEffect, useState } from "react";
import { Card, Form, Button } from "react-bootstrap";

export default function SettingsPage() {
  const [electricPrice, setElectricPrice] = useState("");
  const [waterPrice, setWaterPrice] = useState("");
  const [otherFee, setOtherFee] = useState(0);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const data = await window.api.getSettings();

    setElectricPrice(data.electric_price);
    setWaterPrice(data.water_price);
    setOtherFee(data.other_fee);
  };

  const handleSave = async () => {
    await window.api.updateSettings({
      electric_price: electricPrice,
      water_price: waterPrice,
    });

    alert("Đã lưu cài đặt");
  };

  return (
    <Card>
      <Card.Body>
        <h3 className="mb-4">Cài đặt hệ thống</h3>

        <Form.Group className="mb-3">
          <Form.Label>Đơn giá điện</Form.Label>

          <Form.Control
            type="number"
            value={electricPrice}
            onChange={(e) => setElectricPrice(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Đơn giá nước</Form.Label>

          <Form.Control
            type="number"
            value={waterPrice}
            onChange={(e) => setWaterPrice(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Chi phí khác mặc định</Form.Label>

          <Form.Control
            type="number"
            value={otherFee}
            onChange={(e) => setOtherFee(e.target.value)}
          />
        </Form.Group>

        <Button onClick={handleSave}>Lưu cài đặt</Button>
      </Card.Body>
    </Card>
  );
}
