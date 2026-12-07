import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createHashRouter, RouterProvider, } from "react-router";
import routes from "./pages";

const rootElement = document.getElementById('app')!;
const router = createHashRouter(routes);

createRoot(rootElement).render(
    <StrictMode>
        <RouterProvider router={router} />
    </StrictMode>);
