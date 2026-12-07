import { createBrowserRouter } from "react-router";
import { Home } from "./pages/app/home";
import { TeacherList } from "./pages/app/teacher-list";
import { TeacherForms } from "./pages/app/teacher-forms";
import { TeacherFormsCompleted } from "./pages/app/teacher-forms-completed";
import { TeacherProfile } from "./pages/app/teacher-profile";

export const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/study", element: <TeacherList /> },
  { path: "/give-classes", element: <TeacherForms /> },
  { path: "/give-classes/register-completed", element: <TeacherFormsCompleted /> },
  { path: "/profile", element: <TeacherProfile /> },
]);