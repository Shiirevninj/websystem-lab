// team2/utils/mockData.js
// UPDATED: Added Lab structure & Team support

export const mockCourses = [
  {
    id: 1,
    name: "Веб Програмчлалын Үндэс",
    clone_id: null,
    picture: "https://i.pinimg.com/1200x/0d/13/46/0d1346fe637831714d4a0a704c4c48a8.jpg",
    start_date: "2025-09-01",
    end_date: "2026-01-15"
  },
  {
    id: 2,
    name: "Мэдээллийн Сан",
    clone_id: null,
    picture: "https://i.pinimg.com/736x/e9/56/a0/e956a08618dd691c53c9404feba70f99.jpg",
    start_date: "2025-09-01",
    end_date: "2026-01-15"
  }
];

export const mockLessons = [
  {
    id: 101,
    course_id: 1,
    lesson_type_id: 1,
    name: "React Үндэс",
    content: "React-ын үндсэн ойлголтууд - Component, Props, State",
    point: 100,
    is_attendable: true,
    parent_id: null,
    is_lab_container: true
  },
  {
    id: 1011,
    course_id: 1,
    lesson_type_id: 3,
    name: "Lab 1: Component Basics",
    content: "Functional component үүсгэх, props дамжуулах",
    point: 25,
    deadline: "2025-11-15T23:59:00Z", // NEW: Deadline
    is_attendable: false,
    parent_id: 101,
    is_lab: true,
    lab_number: 1,
    is_team_work: false
  },
  {
    id: 1012,
    course_id: 1,
    lesson_type_id: 3,
    name: "Lab 2: State Management",
    content: "useState hook ашиглан state удирдах",
    point: 25,
    deadline: "2025-11-20T23:59:00Z",
    is_attendable: false,
    parent_id: 101,
    is_lab: true,
    lab_number: 2,
    is_team_work: false
  },
  {
    id: 1013,
    course_id: 1,
    lesson_type_id: 3,
    name: "Lab 3: Event Handling",
    content: "onClick, onChange events боловсруулах",
    point: 25,
    deadline: "2025-11-25T23:59:00Z",
    is_attendable: false,
    parent_id: 101,
    is_lab: true,
    lab_number: 3,
    is_team_work: false
  },
  {
    id: 1014,
    course_id: 1,
    lesson_type_id: 3,
    name: "Lab 4: Mini Project - TODO App",
    content: "Бүрэн ажиллагаатай TODO app бүтээх (багаар хийх)",
    point: 25,
    deadline: "2025-11-30T23:59:00Z",
    is_attendable: false,
    parent_id: 101,
    is_lab: true,
    lab_number: 4,
    is_team_work: true,
    team_size: 2,
    individual_grading: true // NEW: Can grade members individually
  },
  
  {
    id: 102,
    course_id: 1,
    lesson_type_id: 1,
    name: "React Hooks",
    content: "useEffect, useContext, Custom hooks",
    point: 100,
    is_attendable: true,
    parent_id: null,
    is_lab_container: true
  },
  {
    id: 1021,
    course_id: 1,
    lesson_type_id: 3,
    name: "Lab 1: useEffect Basics",
    content: "useEffect ашиглан side effects удирдах",
    point: 30,
    deadline: "2025-12-05T23:59:00Z",
    is_attendable: false,
    parent_id: 102,
    is_lab: true,
    lab_number: 1,
    is_team_work: false
  },
  {
    id: 1022,
    course_id: 1,
    lesson_type_id: 3,
    name: "Lab 2: API Integration",
    content: "useEffect + fetch ашиглан API дуудах (багаар)",
    point: 35,
    deadline: "2025-12-10T23:59:00Z",
    is_attendable: false,
    parent_id: 102,
    is_lab: true,
    lab_number: 2,
    is_team_work: true,
    team_size: 3,
    individual_grading: true
  },
  {
    id: 1023,
    course_id: 1,
    lesson_type_id: 3,
    name: "Lab 3: Custom Hooks",
    content: "Өөрийн custom hook бүтээх",
    point: 35,
    deadline: "2025-12-15T23:59:00Z",
    is_attendable: false,
    parent_id: 102,
    is_lab: true,
    lab_number: 3,
    is_team_work: false
  },
  
  {
    id: 103,
    course_id: 2,
    lesson_type_id: 2,
    name: "SQL Үндэс",
    content: "SQL queries, JOIN operations",
    point: 150,
    is_attendable: true,
    parent_id: null,
    is_lab_container: true
  },
  {
    id: 1031,
    course_id: 2,
    lesson_type_id: 3,
    name: "Lab 1: SELECT Queries",
    content: "Basic SELECT, WHERE, ORDER BY",
    point: 50,
    deadline: "2025-12-01T23:59:00Z",
    is_attendable: false,
    parent_id: 103,
    is_lab: true,
    lab_number: 1,
    is_team_work: false
  },
  {
    id: 1032,
    course_id: 2,
    lesson_type_id: 3,
    name: "Lab 2: JOIN Operations",
    content: "INNER JOIN, LEFT JOIN практик дасгал",
    point: 50,
    deadline: "2025-12-08T23:59:00Z",
    is_attendable: false,
    parent_id: 103,
    is_lab: true,
    lab_number: 2,
    is_team_work: false
  },
  {
    id: 1033,
    course_id: 2,
    lesson_type_id: 3,
    name: "Lab 3: Database Design Project",
    content: "Бүрэн ERD зурж, database design хийх (багаар)",
    point: 50,
    deadline: "2025-12-15T23:59:00Z",
    is_attendable: false,
    parent_id: 103,
    is_lab: true,
    lab_number: 3,
    is_team_work: true,
    team_size: 2,
    individual_grading: true
  }
];

export const mockUsers = [
  {
    id: 1,
    first_name: "Бат",
    last_name: "Дорж",
    father_name: "Болд",
    picture: "https://i.pinimg.com/1200x/d3/57/f2/d357f2c46b1172f856ef63d8143d836b.jpg",
    username: "bat.dorj",
    email: "bat.dorj@school.mn",
    role_id: 1, // Teacher
    password: "hashed_password"
  },
  {
    id: 2,
    first_name: "Сар",
    last_name: "Цэцэг",
    father_name: "Гантулга",
    picture: "https://i.pinimg.com/736x/75/29/93/7529939a5645116bfbd9044ed049ff37.jpg",
    username: "sar.tsetseg",
    email: "sar.tsetseg@student.mn",
    role_id: 2,
    password: "hashed_password"
  },
  {
    id: 3,
    first_name: "Болд",
    last_name: "Эрдэнэ",
    father_name: "Баяр",
    picture: "https://i.pinimg.com/1200x/65/2f/79/652f79727464c1e2792483dde50b1e72.jpg",
    username: "bold.erdene",
    email: "bold.erdene@student.mn",
    role_id: 2,
    password: "hashed_password"
  },
  {
    id: 4,
    first_name: "Номин",
    last_name: "Төмөр",
    father_name: "Цэнд",
    picture: "https://i.pinimg.com/736x/dd/05/e1/dd05e13cd1813f1a1b6c83e53a30db38.jpg",
    username: "nomin.tumor",
    email: "nomin.tumor@student.mn",
    role_id: 2,
    password: "hashed_password"
  },
  {
    id: 5,
    first_name: "Ариун",
    last_name: "Баяр",
    father_name: "Содном",
    picture: "https://i.pinimg.com/1200x/cd/b2/91/cdb291faa818e161da9fe5c7f4c5657d.jpg",
    username: "ariun.bayar",
    email: "ariun.bayar@student.mn",
    role_id: 2,
    password: "hashed_password"
  }
];

// NEW: Teams for group work
export const mockTeams = [
  {
    id: 1,
    lesson_id: 1014, // Lab 4: TODO App
    name: "Team Alpha",
    members: [2, 3] // Сар & Болд
  },
  {
    id: 2,
    lesson_id: 1014,
    name: "Team Beta",
    members: [4, 5] // Номин & Ариун
  },
  {
    id: 3,
    lesson_id: 1022, // Lab 2: API Integration
    name: "API Warriors",
    members: [2, 3, 4] // 3 students
  },
  {
    id: 4,
    lesson_id: 1033, // Database Design
    name: "DB Designers",
    members: [3, 5]
  }
];

// UPDATED: Added individual grades for team members
export const mockSubmissions = [
  {
    id: 1,
    lesson_id: 1011,
    user_id: 2,
    team_id: null,
    content: "Component үүсгэж, props дамжуулах дасгалыг хийлээ. Functional component ашигласан.",
    file_url: "https://example.com/files/lab1_student2.zip",
    grade_point: 22,
    status: "graded",
    created_at: "2025-11-10T10:30:00Z",
    updated_at: "2025-11-11T14:20:00Z",
    graded_at: "2025-11-11T14:20:00Z",
    teacher_comment: "Сайн ажил! Props correctly used.",
    is_late: false // On time
  },
  {
    id: 2,
    lesson_id: 1011,
    user_id: 3,
    team_id: null,
    content: "Functional component бүтээж, parent-аас props хүлээн авч харуулав.",
    file_url: "https://example.com/files/lab1_student3.zip",
    grade_point: 24,
    status: "graded",
    created_at: "2025-11-10T11:15:00Z",
    updated_at: "2025-11-11T15:00:00Z",
    graded_at: "2025-11-11T15:00:00Z",
    teacher_comment: "Маш сайн! Clean code.",
    is_late: false
  },
  
  // Team submission with individual grades
  {
    id: 3,
    lesson_id: 1014,
    user_id: 2,
    team_id: 1,
    content: "TODO app бүтээлээ. Add, Delete, Mark complete features бүгд ажиллаж байна.",
    file_url: "https://example.com/files/lab4_team1.zip",
    grade_point: 24, // Default team grade
    status: "graded",
    created_at: "2025-11-15T14:00:00Z",
    updated_at: "2025-11-16T10:00:00Z",
    graded_at: "2025-11-16T10:00:00Z",
    teacher_comment: "Excellent teamwork!",
    is_late: false,
    // NEW: Individual grades for team members
    individual_grades: {
      2: 24, // Сар: 24 points
      3: 23  // Болд: 23 points (өөр оноо!)
    }
  },
  {
    id: 4,
    lesson_id: 1014,
    user_id: 4,
    team_id: 2,
    content: "TODO app with filter features. LocalStorage ашигласан.",
    file_url: "https://example.com/files/lab4_team2.zip",
    grade_point: null,
    status: "submitted",
    created_at: "2025-11-15T16:30:00Z",
    updated_at: "2025-11-15T16:30:00Z",
    graded_at: null,
    teacher_comment: null,
    is_late: false,
    individual_grades: null
  },
  
  {
    id: 5,
    lesson_id: 1022,
    user_id: 2,
    team_id: 3,
    content: "REST API дуудаж, data харуулах app хийлээ.",
    file_url: "https://example.com/files/lab2_team3.zip",
    grade_point: 32,
    status: "graded",
    created_at: "2025-11-18T09:00:00Z",
    updated_at: "2025-11-19T11:00:00Z",
    graded_at: "2025-11-19T11:00:00Z",
    teacher_comment: "Good API integration.",
    is_late: false,
    individual_grades: {
      2: 33, // Сар: 33
      3: 32, // Болд: 32
      4: 31  // Номин: 31
    }
  },
  
  // Late submission
  {
    id: 6,
    lesson_id: 1012,
    user_id: 4,
    team_id: null,
    content: "Counter app with increment/decrement.",
    file_url: null,
    grade_point: null,
    status: "submitted",
    created_at: "2025-11-21T10:30:00Z", // After deadline!
    updated_at: "2025-11-21T10:30:00Z",
    graded_at: null,
    teacher_comment: null,
    is_late: true // LATE!
  }
];

// NEW: Chat messages between teacher and student
export const mockChats = [
  {
    id: 1,
    submission_id: 3, // Team Alpha submission
    sender_id: 1, // Teacher
    message: "Сайн ажил хийсэн байна! Гэхдээ error handling нэмвэл илүү сайн болно.",
    created_at: "2025-11-16T10:05:00Z",
    is_read: true
  },
  {
    id: 2,
    submission_id: 3,
    sender_id: 2, // Student Сар
    message: "Баярлалаа! Error handling-г яаж нэмэх вэ? try-catch ашиглах уу?",
    created_at: "2025-11-16T14:30:00Z",
    is_read: true
  },
  {
    id: 3,
    submission_id: 3,
    sender_id: 1, // Teacher
    message: "Тийм ээ, try-catch ашиглаад async функц дээр error state оруулаарай. Жишээ код явуулья уу?",
    created_at: "2025-11-16T15:00:00Z",
    is_read: false
  },
  {
    id: 4,
    submission_id: 1,
    sender_id: 2, // Student
    message: "Багш аа, би props destructuring ашиглаж болох уу?",
    created_at: "2025-11-11T16:00:00Z",
    is_read: true
  },
  {
    id: 5,
    submission_id: 1,
    sender_id: 1, // Teacher
    message: "Мэдээжийн хэрэг! Destructuring ашиглавал код илүү цэвэрхэн болно.",
    created_at: "2025-11-11T16:30:00Z",
    is_read: true
  }
];

export const mockLessonTypes = [
  { id: 1, name: "Лекц", priority: 1 },
  { id: 2, name: "Лаборатори", priority: 2 },
  { id: 3, name: "Даалгавар", priority: 3 }
];


// Helper functions
export const getSubmissionsByLesson = (lessonId) => {
  return mockSubmissions.filter(s => s.lesson_id === lessonId);
};

export const getSubmissionsByCourse = (courseId) => {
  const courseLessons = mockLessons.filter(l => l.course_id === courseId);
  const lessonIds = courseLessons.map(l => l.id);
  return mockSubmissions.filter(s => lessonIds.includes(s.lesson_id));
};

export const getSubmissionById = (submissionId) => {
  return mockSubmissions.find(s => s.id === submissionId);
};

export const getUserById = (userId) => {
  return mockUsers.find(u => u.id === userId);
};

export const getLessonById = (lessonId) => {
  return mockLessons.find(l => l.id === lessonId);
};

export const getCourseById = (courseId) => {
  return mockCourses.find(c => c.id === courseId);
};

export const getTeamById = (teamId) => {
  return mockTeams.find(t => t.id === teamId);
};

export const getTeamMembers = (teamId) => {
  const team = getTeamById(teamId);
  if (!team) return [];
  return team.members.map(userId => getUserById(userId));
};

export const getLabs = (lessonId) => {
  return mockLessons.filter(l => l.parent_id === lessonId && l.is_lab);
};

export const getMainLessons = (courseId) => {
  return mockLessons.filter(l => l.course_id === courseId && l.parent_id === null);
};

// NEW: Chat helpers
export const getChatsBySubmission = (submissionId) => {
  return mockChats.filter(c => c.submission_id === submissionId)
    .sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
};

export const getUnreadChatCount = (submissionId, userId) => {
  return mockChats.filter(c => 
    c.submission_id === submissionId && 
    c.sender_id !== userId && 
    !c.is_read
  ).length;
};

// NEW: Rankings
export const getLabRankings = (lessonId) => {
  const submissions = getSubmissionsByLesson(lessonId);
  const gradedSubmissions = submissions.filter(s => s.status === 'graded' && s.grade_point !== null);
  
  // For team submissions with individual grades
  const rankings = [];
  gradedSubmissions.forEach(sub => {
    if (sub.team_id && sub.individual_grades) {
      // Add each team member individually
      Object.keys(sub.individual_grades).forEach(userId => {
        rankings.push({
          user_id: parseInt(userId),
          grade: sub.individual_grades[userId],
          submission_id: sub.id,
          is_team: true,
          team_id: sub.team_id
        });
      });
    } else {
      // Individual submission
      rankings.push({
        user_id: sub.user_id,
        grade: sub.grade_point,
        submission_id: sub.id,
        is_team: false,
        team_id: null
      });
    }
  });
  
  // Sort by grade descending
  return rankings.sort((a, b) => b.grade - a.grade);
};