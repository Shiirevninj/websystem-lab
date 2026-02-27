import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { PageHeader, Card, Button, Input, Textarea } from "../components/UI";

export default function SchoolEdit(){
  const nav = useNavigate();
  const { school_id } = useParams();
  return (
    <div className="space-y-4">
      <PageHeader title={`Сургуулийн мэдээлэл засах #${school_id}`} />
      <Card>
  <form className="grid sm:grid-cols-2 gap-4" onSubmit={(e)=>{e.preventDefault(); nav("..");}}>
          <Input label="Сургуулийн нэр" defaultValue="ШУТИС" required />
          <Input label="Байршил (хот)" defaultValue="Улаанбаатар" />
          <Input label="Утас" defaultValue="+976-11-654321" />
          <Input label="Имэйл" type="email" defaultValue="info@must.edu.mn" />
          <div className="sm:col-span-2"><Textarea label="Тайлбар" defaultValue="Инженерийн чиглэлийн тэргүүлэгч." /></div>
          <div className="sm:col-span-2 flex items-center justify-end gap-2">
            <Button type="button" variant="ghost" onClick={()=>nav(-1)}>Болих</Button>
            <Button type="submit">Хадгалах</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}