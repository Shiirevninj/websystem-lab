import React, { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { PageHeader, Card, Button, Input, Textarea, Select } from "../components/UI";

export default function LessonEdit(){
  const nav = useNavigate();
  const { course_id, lesson_id } = useParams();
  // Mock loaded data (should be fetched from API)
  const [title, setTitle] = useState("Router v6 Basics");
  const [duration, setDuration] = useState(50);
  const [summary, setSummary] = useState("Route, Outlet, NavLink ашиглах суурь.");
  const [difficulty, setDifficulty] = useState("Дунд");
  const [status, setStatus] = useState("Идэвхтэй");
  const [order, setOrder] = useState(1);
  const [videoUrl, setVideoUrl] = useState("https://reactrouter.com/en/main");
  const [resources, setResources] = useState("https://reactrouter.com, https://github.com/remix-run/react-router");
  const [tags, setTags] = useState("react, router");

  const errors = useMemo(() => {
    const e = {};
    if (!title.trim()) e.title = "Гарчиг шаардлагатай";
    if (duration !== "" && Number(duration) <= 0) e.duration = "Эерэг тоо оруулна уу";
    if (videoUrl) { try { new URL(videoUrl); } catch { e.videoUrl = "Бүрэн URL оруулна уу (https://...)"; } }
    return e;
  }, [title, duration, videoUrl]);

  // Preview-related computed values removed as per request

  const handleSubmit = (e) => {
    e.preventDefault();
    if (Object.keys(errors).length) return;
    // TODO: call API then navigate
    nav("..");
  };

  const onKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
      e.preventDefault();
      if (!Object.keys(errors).length) nav("..");
    }
  };
  return (
    <div className="space-y-4">
      <PageHeader title={`Сэдэв засах #${lesson_id}`} subtitle={`Course #${course_id}`} />
      <Card>
        <form className="grid sm:grid-cols-2 gap-4" onSubmit={handleSubmit} onKeyDown={onKeyDown}>
          <Input label="Гарчиг" value={title} onChange={(e)=>setTitle(e.target.value)} required hint={errors.title} />
          <Input label="Хугацаа (мин)" type="number" value={duration} onChange={(e)=>setDuration(e.target.value)} hint={errors.duration} />

          <Select label="Түвшин" value={difficulty} onChange={(e)=>setDifficulty(e.target.value)}>
            {['Амархан','Дунд','Хүнд'].map(x=> <option key={x} value={x}>{x}</option>)}
          </Select>
          <Select label="Төлөв" value={status} onChange={(e)=>setStatus(e.target.value)}>
            {['Идэвхтэй','Идэвхгүй','Ноорог'].map(x=> <option key={x} value={x}>{x}</option>)}
          </Select>

          <Input label="Дэс дугаар" type="number" value={order} onChange={(e)=>setOrder(Number(e.target.value || 0))} />
          <Input label="Видео URL" placeholder="https://..." value={videoUrl} onChange={(e)=>setVideoUrl(e.target.value)} hint={errors.videoUrl} />

          <div className="sm:col-span-2">
            <Textarea label="Агуулгын товч" value={summary} onChange={(e)=>setSummary(e.target.value)} />
            <div className="mt-1 text-xs text-slate-400">{summary.length} тэмдэгт</div>
          </div>

          <Input className="sm:col-span-2" label="Нөөц (CSV URL-ууд)" value={resources} onChange={(e)=>setResources(e.target.value)} />
          <Input className="sm:col-span-2" label="Тагууд (CSV)" value={tags} onChange={(e)=>setTags(e.target.value)} />

          <div className="sm:col-span-2 flex items-center justify-end gap-2">
            <div className="flex gap-2">
              <Button type="button" variant="ghost" onClick={()=>nav(-1)}>Болих</Button>
              <Button type="submit" disabled={Object.keys(errors).length>0}>Хадгалах</Button>
            </div>
          </div>
        </form>
      </Card>
    </div>
  );
}
