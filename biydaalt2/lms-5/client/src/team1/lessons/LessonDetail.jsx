// src/team1/lessons/LessonDetail.jsx
import { Link, useParams } from "react-router-dom";

export default function LessonDetail() {
  const { lessonId } = useParams();

  const lesson = {
    id: Number(lessonId),
    title: "React суурь",
    order: 3,
    duration: "60 мин",
    published: true,
    content: "JSX, component, props, state, lifecycle тухай.",
  };

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{lesson.title}</h1>
        <div className="flex gap-2">
          {/* relative */}
          <Link to="edit" className="px-3 py-2 border rounded">
            Засах
          </Link>
          <Link to=".." className="underline">
            Буцах
          </Link>
        </div>
      </div>

      <div className="p-4 border rounded bg-white whitespace-pre-wrap">{lesson.content}</div>
    </div>
  );
}
