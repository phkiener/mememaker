import type { Template } from "./types.ts";

export type {
    Template,
    Caption,
    TextStyle,
    Position,
    TextTransform,
    FontEffect,
    VerticalAlignment,
    HorizontalAlignment
} from "./types.ts";

let cachedTemplates: Template[] | undefined = undefined;

export async function loadTemplates(): Promise<Template[]> {
    if (cachedTemplates) {
        return cachedTemplates;
    }

    const indexResponse = await fetch(`${import.meta.env.BASE_URL}/index.json`);
    if (!indexResponse.ok) {
        console.error(`Could not load index of templates: ${indexResponse.status}`);
        return [];
    }

    const readTemplates: Template[] = [];
    const templateIds = await indexResponse.json() as { ids: string[] };
    for (const id of templateIds.ids) {
        const manifestPath = `${import.meta.env.BASE_URL}/${id}/`;
        const templateManifest = await fetch(`${manifestPath}/manifest.json`);

        if (!templateManifest.ok) {
            console.error(`Could not load manifest for template ${id}: ${templateManifest.status}`);
            continue;
        }

        const manifest = await templateManifest.json() as Template;
        readTemplates.push({ ...manifest, imageUrl: manifestPath + manifest.imageUrl });
    }

    cachedTemplates = readTemplates;
    return readTemplates;
}

export async function loadTemplate(id: string): Promise<Template | undefined> {
    const templates = await loadTemplates();

    return templates.find(t => t.id == id);
}
