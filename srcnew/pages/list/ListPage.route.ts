import type { RouteObject } from "react-router";
import Page from "./ListPage";
import Loader from "./ListPage.loader";

export default {
    path: "/",
    Component: Page,
    loader: Loader.loadData
} satisfies RouteObject;
