import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { PageHeader, Card, Button, Input, Select, Textarea } from "../components/UI";

export default function CourseEdit(){
  const nav = useNavigate();
  const { course_id } = useParams();
  return (
    <div className="space-y-4">
      <PageHeader title={`Хичээлийн мэдээлэл засах #${course_id}`} />
      <Card>
  <form className="grid sm:grid-cols-2 gap-4" onSubmit={(e)=>{e.preventDefault(); nav("..");}}>
          <Input label="Хичээлийн нэр" defaultValue="Вэб Системс" required />
          <Input label="Код" defaultValue="ITM301" />
          <Select label="Ангилал" defaultValue="МТ">
            <option>Кибер</option>
            <option>МТ</option>
            <option>Сүлжээ</option>
          </Select>
          <Input label="Кредит" type="number" defaultValue={3} />
          <Input label="Оюутны тоо" type="number" defaultValue={30} />
          <div className="sm:col-span-2"><Textarea label="Тайлбар" defaultValue="Tailwind + Router төсөл." /></div>
          <div className="sm:col-span-2 flex items-center justify-end gap-2">
            <Button type="button" variant="ghost" onClick={()=>nav(-1)}>Болих</Button>
            <Button type="submit">Хадгалах</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}