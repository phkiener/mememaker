import { type LoaderFunctionArgs, useLoaderData } from "react-router";
import { loadTemplate, type Template } from "../../templates";

export function useCreatePageData() {
    return useLoaderData<Template | undefined>()
}

export async function loadCreatePageData(args: LoaderFunctionArgs) {
    if (args.params.id) {
        return await loadTemplate(args.params.id);
    }

    return undefined;
}

export default { loadData: loadCreatePageData, useData: useCreatePageData };
