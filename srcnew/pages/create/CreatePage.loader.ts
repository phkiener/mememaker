import { useLoaderData } from "react-router";
import { loadTemplates, type Template } from "../../templates";

export function useCreatePageData() {
    return useLoaderData<Template[]>()
}

export async function loadCreatePageData() {
    return await loadTemplates();
}

export default { loadData: loadCreatePageData, useData: useCreatePageData };
