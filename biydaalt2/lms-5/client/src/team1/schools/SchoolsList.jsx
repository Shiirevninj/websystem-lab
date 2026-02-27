import React from "react";
import { Link } from "react-router-dom";
import { PageHeader, Card, Button, Table } from "../components/UI";

const mock = [
  { id: 1, name: "МУИС", city: "Улаанбаатар", phone: "+976-11-123456" },
  { id: 2, name: "ШУТИС", city: "Улаанбаатар", phone: "+976-11-654321" },
];

export default function SchoolsList() {
  return (
    <div className="space-y-4">
  <PageHeader title="Сургуулийн жагсаалт" subtitle="Байгууллагын бүртгэл" right={<Link to="create"><Button>➕ Нэмэх</Button></Link>} />
      <Card>
        <Table columns={["ID", "Нэр", "Хот", "Утас", "Үйлдэл"]}>
          {mock.map((s) => (
            <tr key={s.id}>
              <td className="px-4 py-3">{s.id}</td>
              <td className="px-4 py-3 font-medium">{s.name}</td>
              <td className="px-4 py-3">{s.city}</td>
              <td className="px-4 py-3">{s.phone}</td>
              <td className="px-4 py-3 flex gap-2">
                <Link to={`${s.id}`}><Button variant="ghost">Харах</Button></Link>
                <Link to={`${s.id}/edit`}><Button variant="ghost">Засах</Button></Link>
              </td>
            </tr>
          ))}
        </Table>
      </Card>
    </div>
  );
}