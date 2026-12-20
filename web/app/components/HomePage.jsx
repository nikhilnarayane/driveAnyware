"use client";

import { useEffect, useState } from "react";
import CourseCatalog from "./CourseCatalog";
import CourseDetail from "./CourseDetail";
import DashboardShell from "./DashboardShell";
import DashboardStats from "./DashboardStats";
import CourseManager from "../../admin/CourseManager";
import UserManagement from "../../admin/UserManagement";
import AppHeader from "../../common/AppHeader";
import AuthForm from "../../common/AuthForm";
import { translations } from "../../common/translations";
import { request } from "../../service/apiClient";

export default function HomePage() {
  const [token, setToken] = useState("");
  const [user, setUser] = useState(null);
  const [language, setLanguage] = useState("en");
  const [page, setPage] = useState("home");
  const [courses, setCourses] = useState([]);
  const [users, setUsers] = useState([]);
  const [progress, setProgress] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    consent: false,
  });
  const [message, setMessage] = useState("");
  const [draft, setDraft] = useState({
    title: "",
    description: "",
    sections: "",
    question: "",
    options: "",
    answer: "0",
  });
  const [examAnswers, setExamAnswers] = useState({});
  const text = translations[language];

  useEffect(() => {
    const storedSession = localStorage.getItem("driveanyware_session");
    if (storedSession) {
      try {
        const session = JSON.parse(storedSession);
        setToken(session.token);
        setUser(session.user);
      } catch {}
    }
  }, []);

  async function refresh(currentToken = token, currentUser = user) {
    if (!currentToken) return;

    try {
      const [courseList, userProgress] = await Promise.all([
        request("/courses", currentToken),
        request("/progress", currentToken),
      ]);
      setCourses(courseList);
      setProgress(userProgress);
      if (currentUser?.role !== "user") {
        setUsers(await request("/admin/users", currentToken));
      }
    } catch (error) {
      setMessage(error.message);
    }
  }

  useEffect(() => {
    if (token) refresh();
  }, [token]);

  async function authenticate(action) {
    setMessage("");

    try {
      if (action === "forgot") {
        await request("/auth/forgot-password", null, {
          method: "POST",
          body: JSON.stringify({ email: form.email }),
        });
        setMessage("If this email exists, reset instructions will be sent.");
        return;
      }

      const result = await request("/auth/" + action, null, {
        method: "POST",
        body: JSON.stringify(form),
      });

      if (action === "register") {
        setPage("login");
        setMessage("Registration submitted. Admin approval required.");
        return;
      }

      setToken(result.token);
      setUser(result.user);
      localStorage.setItem("driveanyware_session", JSON.stringify(result));
      setPage("home");
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function performAction(path, body, method = "POST") {
    try {
      await request(path, token, { method, body: JSON.stringify(body) });
      setMessage("Saved successfully");
      await refresh();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function submitExam() {
    try {
      const result = await request(
        "/courses/" + selectedCourse._id + "/exam",
        token,
        {
          method: "POST",
          body: JSON.stringify({ answers: examAnswers }),
        },
      );
      setMessage(
        "Exam score: " +
          result.score +
          "%. " +
          (result.passed ? "Passed!" : "Try again."),
      );
      refresh();
    } catch (error) {
      setMessage(error.message);
    }
  }

  function logout() {
    localStorage.removeItem("driveanyware_session");
    setUser(null);
    setToken("");
    setPage("login");
  }

  function navigate(nextPage) {
    setPage(nextPage);
    setSelectedCourse(null);
  }

  const completedCount = progress.filter(
    (item) => item.status === "completed",
  ).length;
  const inProgressCount = progress.filter(
    (item) => item.status !== "completed",
  ).length;

  return (
    <div className="min-h-screen">
      <AppHeader
        user={user}
        language={language}
        translations={text}
        onLanguageChange={setLanguage}
        onLogout={logout}
      />
      {!user ? (
        <AuthForm
          page={page}
          setPage={setPage}
          form={form}
          setForm={setForm}
          message={message}
          translations={text}
          onAuth={authenticate}
        />
      ) : (
        <DashboardShell
          user={user}
          page={page}
          message={message}
          translations={text}
          onNavigate={navigate}
        >
          {page === "home" && (
            <DashboardStats
              courseCount={courses.length}
              completedCount={completedCount}
              inProgressCount={inProgressCount}
              translations={text}
            />
          )}
          {(page === "home" || page === "courses") && !selectedCourse && (
            <CourseCatalog
              courses={courses}
              progress={progress}
              language={language}
              translations={text}
              onSelectCourse={(course) => {
                setSelectedCourse(course);
                setPage("courses");
              }}
            />
          )}
          {page === "courses" && selectedCourse && (
            <CourseDetail
              course={selectedCourse}
              progress={progress}
              language={language}
              translations={text}
              examAnswers={examAnswers}
              setExamAnswers={setExamAnswers}
              onBack={() => setSelectedCourse(null)}
              onAction={performAction}
              onSubmitExam={submitExam}
            />
          )}
          {page === "users" && user.role !== "user" && (
            <UserManagement users={users} onAction={performAction} />
          )}
          {page === "manage" && user.role !== "user" && (
            <CourseManager
              draft={draft}
              setDraft={setDraft}
              onCreateCourse={(course) =>
                performAction("/admin/courses", course)
              }
            />
          )}
        </DashboardShell>
      )}
    </div>
  );
}
