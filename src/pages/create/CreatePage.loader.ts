import { type LoaderFunctionArgs, useLoaderData } from "react-router";
import { loadTemplate } from "@/templates";
import type { CaptionInstance, TemplateInstance } from "@/pages/create/types.ts";

export function useCreatePageData() {
    return useLoaderData<TemplateInstance | undefined>()
}

export async function loadCreatePageData(args: LoaderFunctionArgs): Promise<TemplateInstance | undefined> {
    if (args.params.id) {
        const template = await loadTemplate(args.params.id);
        if (template) {
            const captions: { [key: string]: CaptionInstance } = {};
            for (const caption of template.captions) {
                captions[caption.label] = { ...caption };
            }

            return {
                title: template.title,
                imageUrl: template.imageUrl,
                captionIds: Object.keys(captions),
                captions: captions
            }
        }

    }

    return undefined;
}

export default { loadData: loadCreatePageData, useData: useCreatePageData };
