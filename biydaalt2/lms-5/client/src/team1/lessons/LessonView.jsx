import React from "react";
import { useParams, Link } from "react-router-dom";
import { PageHeader, Card, Button } from "../components/UI";

export default function LessonView(){
  const { course_id, lesson_id } = useParams();
  const data = {
    id: lesson_id,
    title: "Router v6 Basics",
    duration: 50,
    body: "Route, Outlet, NavLink ашиглах суурь.",
    difficulty: "Дунд",
    status: "Идэвхтэй",
    order: 1,
    videoUrl: "https://reactrouter.com/en/main",
    resources: [
      "https://reactrouter.com",
      "https://github.com/remix-run/react-router",
    ],
    tags: ["react", "router"],
  };
  const printPage = () => window.print();
  return (
    <div className="space-y-4">
      <PageHeader
        title={`Сэдэв харах #${data.id}`}
        subtitle={`Course #${course_id}`}
        right={
          <div className="flex gap-2">
            <Button variant="ghost" onClick={printPage}>Хэвлэх</Button>
            <Link to={`edit`}><Button>Засах</Button></Link>
          </div>
        }
      />
      <Card>
        <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
          <div>
            <dt className="text-slate-400 text-sm">Гарчиг</dt>
            <dd className="text-white font-medium">{data.title}</dd>
          </div>
          <div>
            <dt className="text-slate-400 text-sm">Хугацаа</dt>
            <dd className="text-white font-medium">{data.duration} мин</dd>
          </div>

          <div>
            <dt className="text-slate-400 text-sm">Түвшин</dt>
            <dd className="text-slate-200">{data.difficulty}</dd>
          </div>
          <div>
            <dt className="text-slate-400 text-sm">Төлөв</dt>
            <dd>
              <span className={
                "inline-flex items-center rounded-full px-2 py-1 text-xs font-medium " +
                (data.status === "Идэвхтэй" ? "bg-emerald-600/20 text-emerald-300 border border-emerald-400/20" : "bg-slate-500/20 text-slate-300 border border-white/10")
              }>
                {data.status}
              </span>
            </dd>
          </div>

          <div>
            <dt className="text-slate-400 text-sm">Дэс дугаар</dt>
            <dd className="text-slate-200">#{data.order}</dd>
          </div>
          <div>
            <dt className="text-slate-400 text-sm">Видео</dt>
            <dd>{data.videoUrl ? <a className="text-indigo-300 underline" href={data.videoUrl} target="_blank" rel="noreferrer">Холбоос</a> : <span className="text-slate-400">-/</span>}</dd>
          </div>

          <div className="sm:col-span-2">
            <dt className="text-slate-400 text-sm">Агуулга</dt>
            <dd className="text-slate-200">{data.body}</dd>
          </div>

          <div className="sm:col-span-2">
            <dt className="text-slate-400 text-sm">Нөөц</dt>
            <dd>
              {data.resources?.length ? (
                <ul className="list-disc pl-6 text-slate-300">
                  {data.resources.map((r,i)=> (
                    <li key={i}><a className="underline" href={r} target="_blank" rel="noreferrer">{r}</a></li>
                  ))}
                </ul>
              ) : <span className="text-slate-400">-/</span>}
            </dd>
          </div>

          <div className="sm:col-span-2">
            <dt className="text-slate-400 text-sm">Тагууд</dt>
            <dd className="flex flex-wrap gap-2">
              {data.tags?.length ? data.tags.map((t,i)=> (
                <span key={i} className="px-2 py-1 text-xs rounded-xl border border-white/10 bg-white/5 text-slate-300">#{t}</span>
              )) : <span className="text-slate-400">-/</span>}
            </dd>
          </div>
        </dl>
      </Card>
    </div>
  );
}
