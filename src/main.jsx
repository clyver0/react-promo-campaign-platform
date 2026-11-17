import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { ParallaxProvider } from "react-scroll-parallax";
import "swiper/css";
import "swiper/swiper-bundle.css";
import App from "./App.jsx";
import { routeLinks } from "./Routes.jsx";
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'

const mainLinks = routeLinks
  .filter((i) => i.element)
  .map((i) => ({
    path: i.path,
    element: i.element,
  }));

// console.log(mainLinks);

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: mainLinks,
  },
]);

const queryClient = new QueryClient(
  {
    defaultOptions: {
      queries: {
        staleTime: 1000 * 60 * 1, // tempo para ele dar refetch novamente
        gcTime: 1000 * 60 * 30, // tempo pra remover dados do cache
      },
    },
  }
)

ReactDOM.createRoot(document.getElementById("root")).render(
  <QueryClientProvider client={queryClient}>
    <React.StrictMode>
      <ParallaxProvider>
        <RouterProvider router={router} />
      </ParallaxProvider>
    </React.StrictMode>
  </QueryClientProvider>
);
