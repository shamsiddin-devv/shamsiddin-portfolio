import type { RouteObject } from "react-router-dom";
import PortfolioPage from "@/pages/portfolio/page";
import ResumePage from "@/pages/resume/page";
import NotFound from "@/pages/NotFound";

const routes: RouteObject[] = [
  { path: "/", element: <PortfolioPage /> },
  { path: "/resume/:lang", element: <ResumePage /> },
  { path: "*", element: <NotFound /> },
];

export default routes;