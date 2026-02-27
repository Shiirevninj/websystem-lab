import React from "react";
import { PageHeader, Card, Table } from "../components/UI";

export default function CourseReport(){
  const rows = [
    { metric: "Бүртгэлтэй оюутан", value: 42 },
    { metric: "Нийт сэдэв", value: 12 },
    { metric: "Идэвхтэй долоо хоног", value: 10 },
  ];
  return (
    <div className="space-y-4">
      <PageHeader title="Хичээлийн тайлан / статистик" />
      <Card>
        <Table columns={["Үзүүлэлт","Утга"]}>
          {rows.map((r)=> (
            <tr key={r.metric}>
              <td className="px-4 py-3 font-medium">{r.metric}</td>
              <td className="px-4 py-3">{r.value}</td>
            </tr>
          ))}
        </Table>
      </Card>
    </div>
  );
}