import { Suspense } from "react";
import { createBrowserRouter } from "react-router";

export const routers = createBrowserRouter([
  {
    path: "/",
    // errorElement: <Error />,
    element: (
      <Suspense fallback="fallback --------------">
        {/* <DashboardLayout /> */}
      </Suspense>
    ),
    children: [
      {
        path: "",
        element: <h1 />,
      },
    ],
  },
]);

export default routers;
