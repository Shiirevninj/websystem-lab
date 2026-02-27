import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Team1Layout from "./Team1Layout";

// Импортуудаа шинэчлэх
import SchoolsList from "./schools/SchoolsList";
import SchoolCreate from "./schools/SchoolCreate";
import SchoolView from "./schools/SchoolView";
import SchoolEdit from "./schools/SchoolEdit";

import CoursesList from "./courses/CoursesList";
import Categories from "./courses/Categories";
import CourseCreate from "./courses/CourseCreate";
import CourseView from "./courses/CourseView";
import CourseEdit from "./courses/CourseEdit";
import CourseReport from "./courses/CourseReport";

import LessonsList from "./lessons/LessonsList";
import LessonCreate from "./lessons/LessonCreate";
import LessonView from "./lessons/LessonView";
import LessonEdit from "./lessons/LessonEdit";
import SchoolReport from "./schools/SchoolReport";

const Index = () => {
  return (
    <Routes>
      <Route path="" element={<Team1Layout />}> 
        {/* Home */}
        <Route index element={<Navigate to="schools" replace />} />

        {/* Section 4: Schools */}
        <Route path="schools" element={<SchoolsList />} />
        <Route path="schools/create" element={<SchoolCreate />} />
        <Route path="schools/:school_id" element={<SchoolView />} />
  <Route path="schools/:school_id/edit" element={<SchoolEdit />} />
  {/* School report routes */}
  <Route path="report" element={<SchoolReport />} />
  <Route path="schools/report" element={<SchoolReport />} />

        {/* Section 5: Courses */}
        <Route path="courses" element={<CoursesList />} />
        <Route path="categories" element={<Categories />} />
        <Route path="courses/create" element={<CourseCreate />} />
        <Route path="courses/:course_id" element={<CourseView />} />
        <Route path="courses/:course_id/edit" element={<CourseEdit />} />
        <Route path="courses/:course_id/report" element={<CourseReport />} />

        {/* Section 6: Lessons */}
        <Route path="courses/:course_id/lessons" element={<LessonsList />} />
        <Route path="courses/:course_id/lessons/create" element={<LessonCreate />} />
        <Route path="courses/:course_id/lessons/:lesson_id" element={<LessonView />} />
        <Route path="courses/:course_id/lessons/:lesson_id/edit" element={<LessonEdit />} />
      </Route>
    </Routes>
  );
};

export default Index;