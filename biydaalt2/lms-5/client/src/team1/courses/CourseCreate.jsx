import React from "react";
import { useNavigate } from "react-router-dom";
import { PageHeader, Card, Button, Input, Select, Textarea } from "../components/UI";

export default function CourseCreate(){
  const nav = useNavigate();
  return (
    <div className="space-y-4">
      <PageHeader title="Шинэ хичээл бүртгэх" />
      <Card>
  <form className="grid sm:grid-cols-2 gap-4" onSubmit={(e)=>{e.preventDefault(); nav("..");}}>
          <Input label="Хичээлийн нэр" placeholder="ж: Вэб Системс" required />
          <Input label="Код" placeholder="ITM301" />
          <Select label="Ангилал" defaultValue="Кибер">
            <option>Кибер</option>
            <option>Мэдээллийн Тех</option>
            <option>Сүлжээ</option>
          </Select>
          <Input label="Цаг (кредит)" type="number" placeholder="3" />
          <Input label="Оюутны тоо" type="number" placeholder="30" />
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
