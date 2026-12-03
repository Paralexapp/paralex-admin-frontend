import { createBrowserRouter, Navigate } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";
import AdminProtectedRoute from "./layouts/AdminProtectedRoute";
import SignIn from "./auth/SiginIn";
import ErrorPage from "./pages/ErrorPage";
import RouteError from "./pages/RouteError";
import DashboardLayout from "./layouts/DashboardLayout";

// Pages load on demand so the sign-in screen doesn't ship the charts, PDF tooling, etc.
const page = (load) => async () => ({ Component: (await load()).default });

export const router = createBrowserRouter([
  {
    // Root layout hosts the app-wide toast container
    element: <RootLayout />,
    // A page that fails to load (e.g. an open tab after a deploy) reloads instead of showing a crash screen
    errorElement: <RouteError />,
    // First paint while the initial page chunk loads
    hydrateFallbackElement: <div className="min-h-dvh bg-stone-50" />,
    children: [
      {
        path: "/", //Admin Login route
        element: <SignIn />,
      },
      {
        path: "/admin/login",
        element: <SignIn />,
      },
      {
        path: "/admin", //Every Admin related route is prefixed with '/admin'
        element: (
          <AdminProtectedRoute>
            <DashboardLayout />
          </AdminProtectedRoute>
        ),
        children: [
          { index: true, lazy: page(() => import("./pages/Dashboard")) },
          { path: "dashboard", lazy: page(() => import("./pages/Dashboard")) },
          { path: "settings", lazy: page(() => import("./pages/AdminSettings")) },
          { path: "app-updates", lazy: page(() => import("./pages/AppUpdates")) },
          { path: "bailbond", lazy: page(() => import("./pages/Bailbond")) },
          { path: "lawyers", lazy: page(() => import("./pages/Lawyers")) },
          { path: "add-lawyer", lazy: page(() => import("./pages/AddLawyer")) },
          { path: "lawyer/:userId", lazy: page(() => import("./pages/LawyerProfile")) },
          { path: "lawyer-verification", lazy: page(() => import("./pages/LawyerVerification")) },
          { path: "users", lazy: page(() => import("./pages/Users")) },
          { path: "add-user", lazy: page(() => import("./pages/AddUser")) },
          { path: "user/:userId", lazy: page(() => import("./pages/UserProfile")) },
          { path: "drivers", lazy: page(() => import("./pages/Drivers")) },
          { path: "add-driver", lazy: page(() => import("./pages/AddDriver")) },
          { path: "online-riders", lazy: page(() => import("./pages/OnlineRiders")) },
          { path: "driver/:driverId", lazy: page(() => import("./pages/DriverProfile")) },
          { path: "process-servers", lazy: page(() => import("./pages/Bailiffs")) },
          { path: "process-server/:userId", lazy: page(() => import("./pages/BailiffProfile")) },
          // Old links (before "bailiff" became "process server")
          { path: "bailiffs", lazy: page(() => import("./pages/Bailiffs")) },
          { path: "bailiff/:userId", lazy: page(() => import("./pages/BailiffProfile")) },
          { path: "notifications", lazy: page(() => import("./pages/Notifications")) },
          { path: "logistics", lazy: page(() => import("./pages/DeliveryRequest")) },
          { path: "delivery/:id", lazy: page(() => import("./pages/DeliveryDetail")) },
          { path: "transaction", lazy: page(() => import("./pages/Transactions")) },
          { path: "bailbond/:id", lazy: page(() => import("./pages/BailBondDetail")) },
          // Old sample-document route; the detail page replaced it
          { path: "bailbonddownload", element: <Navigate to="/admin/bailbond" replace /> },
          { path: "post-news", lazy: page(() => import("./pages/PostNewsForm")) },
          { path: "network-posts", lazy: page(() => import("./pages/NetworkPosts")) },
          { path: "lcis", lazy: page(() => import("./pages/LcisSearch")) },
          { path: "lcis/record", lazy: page(() => import("./pages/LcisRecord")) },
          { path: "bims", lazy: page(() => import("./pages/BimsSearch")) },
          { path: "bims/:id", lazy: page(() => import("./pages/BimsRecord")) },
        ],
      },
      {
        path: "*",
        element: <ErrorPage />
      },
    ],
  },
]);
