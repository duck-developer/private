import { createBrowserRouter } from "react-router-dom";
import { Admin, Projetos, Home, Tags } from "./pages";
import { Main_Layout } from "./layout";
import { Private } from "./routes/private";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Main_Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/Projetos",
        element: <Projetos />,
      },
      {
        path: "/Tags",
        element: <Tags />,
      },
    ],
  },
  {
    path: "/5",
    element: <Admin />,
  },
  {
    path: "/admin",
    element: (
      <Private>
        <Admin />,
      </Private>
    ),
  },
]);
