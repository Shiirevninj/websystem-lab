import React from "react";
import { useParams, Link } from "react-router-dom";
import { PageHeader, Card, Button } from "../components/UI";

export default function SchoolView(){
  const { school_id } = useParams();
  const data = { id: school_id, name: "ШУТИС", city: "Улаанбаатар", phone: "+976-11-654321", about: "Инженерийн чиглэлийн тэргүүлэгч." };
  return (
    <div className="space-y-4">
  <PageHeader title={`Сургуулийн мэдээлэл #${data.id}`} right={<Link to={`edit`}><Button>Засах</Button></Link>} />
      <Card>
        <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
          <div><dt className="text-slate-400 text-sm">Нэр</dt><dd className="text-white font-medium">{data.name}</dd></div>
          <div><dt className="text-slate-400 text-sm">Хот</dt><dd className="text-white font-medium">{data.city}</dd></div>
          <div><dt className="text-slate-400 text-sm">Утас</dt><dd className="text-white font-medium">{data.phone}</dd></div>
          <div className="sm:col-span-2"><dt className="text-slate-400 text-sm">Тайлбар</dt><dd className="text-slate-200">{data.about}</dd></div>
        </dl>
      </Card>
    </div>
  );
}