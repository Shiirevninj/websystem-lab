import React from "react";
import { useNavigate } from "react-router-dom";
import { PageHeader, Card, Button, Input, Textarea } from "../components/UI";

export default function SchoolCreate() {
  const nav = useNavigate();
  return (
    <div className="space-y-4">
      <PageHeader title="Шинэ сургууль бүртгэх" />
      <Card>
  <form className="grid sm:grid-cols-2 gap-4" onSubmit={(e)=>{e.preventDefault(); nav("..");}}>
          <Input label="Сургуулийн нэр" placeholder="ж: ШУТИС" required />
          <Input label="Байршил (хот)" placeholder="Улаанбаатар" />
          <Input label="Утас" placeholder="+976-..." />
          <Input label="Имэйл" type="email" placeholder="info@school.mn" />
          <div className="sm:col-span-2"><Textarea label="Тайлбар" placeholder="Танилцуулга..." /></div>
          <div className="sm:col-span-2 flex items-center justify-end gap-2">
            <Button type="button" variant="ghost" onClick={()=>nav(-1)}>Болих</Button>
            <Button type="submit">Хадгалах</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}