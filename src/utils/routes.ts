import { createBrowserRouter } from "react-router";
import { HomePage } from "../components/HomePage";
import { LoginPage } from "../components/LoginPage";
import { SignUpPage } from "../components/SignUpPage";
import { AssessmentPage } from "../components/AssessmentPage";
import { DashboardPage } from "../components/DashboardPage";
import { ResourcesPage } from "../components/ResourcesPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: HomePage,
  },
  {
    path: "/login",
    Component: LoginPage,
  },
  {
    path: "/signup",
    Component: SignUpPage,
  },
  {
    path: "/assessment",
    Component: AssessmentPage,
  },
  {
    path: "/dashboard",
    Component: DashboardPage,
  },
  {
    path: "/resources",
    Component: ResourcesPage,
  },
]);
