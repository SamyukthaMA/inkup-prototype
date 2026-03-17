import { createBrowserRouter } from "react-router";
import { Landing } from "./pages/Landing";
import { Onboarding } from "./pages/Onboarding";
import { Dashboard } from "./pages/Dashboard";
import { PathwayDetail } from "./pages/PathwayDetail";
import { Exercise } from "./pages/Exercise";
import { Community } from "./pages/Community";
import { Leaderboard } from "./pages/Leaderboard";
import { Profile } from "./pages/Profile";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Landing,
  },
  {
    path: "/onboarding",
    Component: Onboarding,
  },
  {
    path: "/dashboard",
    Component: Dashboard,
  },
  {
    path: "/pathway/:pathwayId",
    Component: PathwayDetail,
  },
  {
    path: "/exercise/:exerciseId",
    Component: Exercise,
  },
  {
    path: "/community",
    Component: Community,
  },
  {
    path: "/leaderboard",
    Component: Leaderboard,
  },
  {
    path: "/profile",
    Component: Profile,
  },
]);
