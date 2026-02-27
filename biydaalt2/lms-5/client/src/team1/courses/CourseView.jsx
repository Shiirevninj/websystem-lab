import React from "react";
import { useParams, Link } from "react-router-dom";
import { PageHeader, Card, Button } from "../components/UI";

export default function CourseView(){
  const { course_id } = useParams();
  const data = { id: course_id, code: "ITM301", name: "Вэб Системс", cat: "МТ", credit: 3, member: 30, desc: "Tailwind + Router төсөл." };
  return (
    <div className="space-y-4">
  <PageHeader title={`Хичээлийн мэдээлэл #${data.id}`} right={<Link to={`edit`}><Button>Засах</Button></Link>} />
      <Card>
        <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
          <div><dt className="text-slate-400 text-sm">Код</dt><dd className="text-white font-medium">{data.code}</dd></div>
          <div><dt className="text-slate-400 text-sm">Нэр</dt><dd className="text-white font-medium">{data.name}</dd></div>
          <div><dt className="text-slate-400 text-sm">Ангилал</dt><dd className="text-white font-medium">{data.cat}</dd></div>
          <div><dt className="text-slate-400 text-sm">Кредит</dt><dd className="text-white font-medium">{data.credit}</dd></div>
          <div><dt className="text-slate-400 text-sm">Оюутны тоо</dt><dd className="text-white font-medium">{data.member}</dd></div>
          <div className="sm:col-span-2"><dt className="text-slate-400 text-sm">Тайлбар</dt><dd className="text-slate-200">{data.desc}</dd></div>
        </dl>
      </Card>
    </div>
  );
}
