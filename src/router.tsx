import { createBrowserRouter, Navigate } from "react-router";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import ArticlePage from "./pages/ArticlePage";
import ErrorPage from "./pages/ErrorPage";
import Signup from "./pages/Signup";
import Signin from "./pages/Signin";
import GuestRoute from "./components/GuestRoute";
import Settings from "./pages/Settings";
import Profile from "./pages/Profile";
import PrivateRoute from "./components/PrivateRoute";
import NewArticle from "./pages/NewArticle";
import EditArticle from "./pages/EditArticle";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Navigate to="/articles" replace />,
      },
      {
        path: "articles",
        element: <Home />,
      },
      {
        path: "articles/:slug",
        element: <ArticlePage />,
      },
      {
        element: <GuestRoute />,
        children: [
          {
            path: "sign-up",
            element: <Signup />,
          },
          {
            path: "sign-in",
            element: <Signin />,
          },
        ],
      },
      {
        element: <PrivateRoute />,
        children: [
          {
            path: "settings",
            element: <Settings />,
          },
          {
            path: "profile",
            element: <Profile />,
          },
          {
            path: "new-article",
            element: <NewArticle />,
          },
          {
            path: "articles/:slug/edit",
            element: <EditArticle />,
          },
        ],
      },

      {
        path: "*",
        element: <ErrorPage />,
      },
    ],
    errorElement: <ErrorPage />,
  },
]);

export default router;
