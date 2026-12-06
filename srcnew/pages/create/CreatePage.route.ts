import type { RouteObject } from "react-router";
import Page from "./CreatePage";
import Loader from "./CreatePage.loader";

export default {
    path: "/create",
    Component: Page,
    loader: Loader.loadData
} satisfies RouteObject;
