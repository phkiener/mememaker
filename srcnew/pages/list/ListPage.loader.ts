import { useLoaderData } from "react-router";
import { loadTemplates, type Template } from "../../templates";

export function useListPageData() {
    return useLoaderData<Template[]>()
}

export async function loadListPageData() {
    return await loadTemplates();
}

export default { loadData: loadListPageData, useData: useListPageData };
