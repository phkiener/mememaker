import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider, } from "react-router";
import routes from "./pages";

const rootElement = document.getElementById('app')!;

const router = createBrowserRouter(routes, { basename: import.meta.env.BASE_URL });
createRoot(rootElement).render(
    <StrictMode>
        <RouterProvider router={router} />
    </StrictMode>);
