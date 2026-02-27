import React, { useState } from "react";
import { PageHeader, Card, Button, Input, Table } from "../components/UI";

export default function Categories(){
  const [categories, setCategories] = useState([
    "Кибер",
    "Мэдээллийн технологи",
    "Програмчлал",
    "Сүлжээ",
    "Хиймэл оюун",
    "Өгөгдөл"
  ]);

  const [name, setName] = useState("");

  const addCategory = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setCategories([...categories, name.trim()]);
    setName("");
  };

  const deleteCategory = (index) => {
    setCategories(categories.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <PageHeader title="Хичээлийн ангилал" />
      <div className="grid sm:grid-cols-3 gap-4">
        <Card>
          <form className="space-y-3" onSubmit={addCategory}>
            <Input 
              label="Ангилалын нэр" 
              placeholder="ж: Программчлал"
              value={name}
              onChange={(e)=>setName(e.target.value)}
            />
            <Button type="submit">Нэмэх</Button>
          </form>
        </Card>
        <div className="sm:col-span-2">
          <Card>
            <Table columns={["#","Нэр","Үйлдэл"]}>
              {categories.map((n,i)=>(
                <tr key={i}>
                  <td className="px-4 py-3">{i+1}</td>
                  <td className="px-4 py-3">{n}</td>
                  <td className="px-4 py-3">
                    <Button variant="ghost" onClick={() => deleteCategory(i)}>
                      Устгах
                    </Button>
                  </td>
                </tr>
              ))}
            </Table>
          </Card>
        </div>
      </div>
    </div>
  );
}
