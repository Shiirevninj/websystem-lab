import React from "react";
import { Link, useParams } from "react-router-dom";
import { PageHeader, Card, Button, Table } from "../components/UI";

export default function LessonsList(){
  const { course_id } = useParams();
  const mock = [
    { id: 101, title: "Tailwind Setup", duration: 45 },
    { id: 102, title: "Router v6 Basics", duration: 50 },
  ];
  return (
    <div className="space-y-4">
  <PageHeader title={`Сэдвийн жагсаалт (Course #${course_id})`} right={<Link to={`create`}><Button>➕ Сэдэв нэмэх</Button></Link>} />
      <Card>
        <Table columns={["ID","Гарчиг","Хугацаа (мин)","Үйлдэл"]}>
          {mock.map((l)=> (
            <tr key={l.id}>
              <td className="px-4 py-3">{l.id}</td>
              <td className="px-4 py-3 font-medium">{l.title}</td>
              <td className="px-4 py-3">{l.duration}</td>
              <td className="px-4 py-3 flex gap-2">
                <Link to={`${l.id}`}><Button variant="ghost">Харах</Button></Link>
                <Link to={`${l.id}/edit`}><Button variant="ghost">Засах</Button></Link>
              </td>
            </tr>
          ))}
        </Table>
      </Card>
    </div>
  );
}
