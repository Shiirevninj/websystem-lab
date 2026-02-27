import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { PageHeader, Card, Button, Table, Input, Select } from "../components/UI";

const MOCK_COURSES = [
  { id: 11, name: "Вэб систем", code: "ITM301", cat: "Мэдээллийн технологи", credits: 3, hours: 48, students: 62, status: "Идэвхтэй", teacher: "Б.Эрдэнэ" },
  { id: 12, name: "Мэдээллийн аюулгүй байдал", code: "SEC201", cat: "Кибер", credits: 2, hours: 32, students: 41, status: "Идэвхтэй", teacher: "Ц.Оюунаа" },
  { id: 13, name: "Өгөгдлийн бүтэц", code: "CS204", cat: "Програмчлал", credits: 3, hours: 48, students: 55, status: "Идэвхтэй", teacher: "Д.Төгөлдөр" },
  { id: 14, name: "Алгоритм ба анализ", code: "CS305", cat: "Програмчлал", credits: 4, hours: 64, students: 38, status: "Идэвхтэй", teacher: "С.Хулан" },
  { id: 15, name: "Мобайл апп хөгжүүлэлт", code: "MOB310", cat: "Мэдээллийн технологи", credits: 3, hours: 48, students: 47, status: "Идэвхтэй", teacher: "Ж.Мөнх-Оргил" },
  { id: 16, name: "Сүлжээний үндэс", code: "NET101", cat: "Сүлжээ", credits: 2, hours: 32, students: 52, status: "Идэвхтэй", teacher: "Г.Тэмүүлэн" },
  { id: 17, name: "Машин сургалт", code: "ML401", cat: "Хиймэл оюун", credits: 3, hours: 48, students: 29, status: "Идэвхтэй", teacher: "П.Болорхүү" },
  { id: 18, name: "Вэб аюулгүй байдал", code: "SEC320", cat: "Кибер", credits: 2, hours: 32, students: 26, status: "Идэвхгүй", teacher: "Ц.Оюунаа" },
  { id: 19, name: "Мэдээллийн сан", code: "DB202", cat: "Өгөгдөл", credits: 3, hours: 48, students: 61, status: "Идэвхтэй", teacher: "Б.Эрдэнэ" },
  { id: 20, name: "Frontend хөгжүүлэлт", code: "FE210", cat: "Мэдээллийн технологи", credits: 3, hours: 48, students: 73, status: "Идэвхтэй", teacher: "А.Халиун" },
];

export default function CoursesList(){
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("Бүгд");
  const [status, setStatus] = useState("Бүгд");
  const [sort, setSort] = useState("students_desc");
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const categories = useMemo(
    () => ["Бүгд", ...Array.from(new Set(MOCK_COURSES.map(c => c.cat)))],
    []
  );

  const filtered = useMemo(() => {
    let list = [...MOCK_COURSES];
    if (query.trim()){
      const q = query.toLowerCase();
      list = list.filter(c => c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q));
    }
    if (cat !== "Бүгд") list = list.filter(c => c.cat === cat);
    if (status !== "Бүгд") list = list.filter(c => c.status === status);

    switch (sort){
      case "name_asc": list.sort((a,b)=> a.name.localeCompare(b.name)); break;
      case "code_asc": list.sort((a,b)=> a.code.localeCompare(b.code)); break;
      case "students_desc": list.sort((a,b)=> b.students - a.students); break;
      case "credits_desc": list.sort((a,b)=> b.credits - a.credits); break;
      default: break;
    }
    return list;
  }, [query, cat, status, sort]);

  const paged = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));

  const totals = useMemo(()=>{
    return filtered.reduce((acc, c)=>{
      acc.students += c.students;
      acc.credits += c.credits;
      acc.hours += c.hours;
      return acc;
    }, { students: 0, credits: 0, hours: 0 });
  }, [filtered]);

  const exportCSV = () => {
    const headers = ["ID","Код","Нэр","Ангилал","Кредит","Цаг","Оюутан","Төлөв","Багш"];
    const rows = filtered.map(c => [c.id, c.code, c.name, c.cat, c.credits, c.hours, c.students, c.status, c.teacher]);
    const csv = [headers, ...rows].map(r => r.map(x => `"${String(x).replace(/"/g,'""')}"`).join(",")).join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "courses.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <PageHeader
        title="Хичээлийн жагсаалт"
        right={
          <div className="flex gap-2">
            <Button variant="ghost" onClick={exportCSV}>CSV</Button>
            <Link to="create"><Button>➕ Нэмэх</Button></Link>
          </div>
        }
      />

      {/* Шүүлтүүрүүд */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <Input
            label="Хайлт"
            placeholder="Нэр эсвэл код..."
            value={query}
            onChange={(e)=>{ setPage(1); setQuery(e.target.value); }}
          />
          <Select label="Ангилал" value={cat} onChange={(e)=>{ setPage(1); setCat(e.target.value); }}>
            {categories.map((c)=> <option key={c} value={c}>{c}</option>)}
          </Select>
          <Select label="Төлөв" value={status} onChange={(e)=>{ setPage(1); setStatus(e.target.value); }}>
            {["Бүгд","Идэвхтэй","Идэвхгүй"].map((s)=> <option key={s} value={s}>{s}</option>)}
          </Select>
          <Select label="Эрэмбэ" value={sort} onChange={(e)=> setSort(e.target.value)}>
            <option value="students_desc">Оюутны тоо (их→бага)</option>
            <option value="name_asc">Нэр (A→Я)</option>
            <option value="code_asc">Код (A→Я)</option>
            <option value="credits_desc">Кредит (их→бага)</option>
          </Select>
        </div>
      </Card>

      {/* Нэгдсэн статистик */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Card className="text-slate-200"><div className="text-sm text-slate-400">Нийт хичээл</div><div className="text-2xl font-semibold">{filtered.length}</div></Card>
        <Card className="text-slate-200"><div className="text-sm text-slate-400">Нийт оюутан</div><div className="text-2xl font-semibold">{totals.students.toLocaleString()}</div></Card>
        <Card className="text-slate-200"><div className="text-sm text-slate-400">Дундаж кредит</div><div className="text-2xl font-semibold">{filtered.length ? (totals.credits/filtered.length).toFixed(1) : 0}</div></Card>
        <Card className="text-slate-200"><div className="text-sm text-slate-400">Нийт цаг</div><div className="text-2xl font-semibold">{totals.hours.toLocaleString()}</div></Card>
      </div>

      {/* Хүснэгт */}
      <Card>
        <Table columns={["ID","Код","Нэр","Ангилал","Кредит","Цаг","Оюутан","Төлөв","Багш","Үйлдэл"]}>
          {paged.map((c)=> (
            <tr key={c.id}>
              <td className="px-4 py-3">{c.id}</td>
              <td className="px-4 py-3">{c.code}</td>
              <td className="px-4 py-3 font-medium text-slate-100">{c.name}</td>
              <td className="px-4 py-3">{c.cat}</td>
              <td className="px-4 py-3">{c.credits}</td>
              <td className="px-4 py-3">{c.hours}</td>
              <td className="px-4 py-3">{c.students.toLocaleString()}</td>
              <td className="px-4 py-3">
                <span className={
                  "inline-flex items-center rounded-full px-2 py-1 text-xs font-medium " +
                  (c.status === "Идэвхтэй" ? "bg-emerald-600/20 text-emerald-300 border border-emerald-400/20" : "bg-slate-500/20 text-slate-300 border border-white/10")
                }>
                  {c.status}
                </span>
              </td>
              <td className="px-4 py-3">{c.teacher}</td>
              <td className="px-4 py-3 flex flex-wrap gap-2">
                <Link to={`${c.id}`}><Button variant="ghost">Харах</Button></Link>
                <Link to={`${c.id}/edit`}><Button variant="ghost">Засах</Button></Link>
                <Link to={`${c.id}/report`}><Button variant="ghost">Тайлан</Button></Link>
                <Link to={`${c.id}/lessons`}><Button variant="ghost">Сэдвүүд</Button></Link>
              </td>
            </tr>
          ))}
        </Table>

        {/* Хуудаслалт */}
        <div className="flex items-center justify-between mt-3 text-sm text-slate-300">
          <div>Нийт {filtered.length} мөр</div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" onClick={()=> setPage(p=> Math.max(1, p-1))} disabled={page===1}>Өмнөх</Button>
            <div>Хуудас {page} / {pageCount}</div>
            <Button variant="ghost" onClick={()=> setPage(p=> Math.min(pageCount, p+1))} disabled={page===pageCount}>Дараах</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}