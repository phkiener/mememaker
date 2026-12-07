import Loader from "./CreatePage.loader";
import { NavLink } from "react-router";
import { useReducer, useState } from "react";
import CaptionControl from "./CaptionControl";
import { buttonVariants } from "@/components/ui/button.tsx";
import * as Lucide from "lucide-react";
import RenderedCaption from "@/pages/create/RenderedCaption.tsx";

type Size = {
    originalHeight: number;
    originalWidth: number;
}

export default function CreatePage() {
    const data = Loader.useData();

    if (!data) {
        return (<>404: Template does not exist.</>);
    }

    const [template, setTemplate] = useState(data);
    const [size, setSize] = useState<Size>({ originalHeight: 0, originalWidth: 0 });

    return (<>
        <header className="h-16 bg-neutral-950 p-4 text-neutral-200 flex items-center gap-2 select-none">
            <h2 className="text-3xl font-medium tracking-light text-neutral-300">{data.title}</h2>

            <NavLink to="/" className={buttonVariants({ variant: "link" })}>
                <Lucide.ArrowLeft />
                All templates
            </NavLink>
        </header>

        <main className="border-box max-h-screen absolute inset-0 flex mt-24 mb-8 mx-8 flex flex-row gap-8">
            <section className="max-h-full">
                <img onLoad={img => getScale(img.currentTarget)}
                     src={template.imageUrl}
                     alt="Template"
                     className="w-full h-full object-contain"
                     style={ { anchorName: "--image"} } />

                <svg viewBox={`0 0 ${size.originalWidth} ${size.originalHeight}`}
                     className="absolute"
                     style={ { positionAnchor: "--image", positionArea: "span-all", height: "anchor-size()", width: "anchor-size()" } }>
                    {template.captionIds.map(id => <RenderedCaption key={id} caption={template.captions[id]} />)}
                </svg>
            </section>
            <section className="grow flex flex-col gap-4 items-stretch pr-4 overflow-y-auto">
                {template.captionIds.map(id => <CaptionControl key={id} caption={template.captions[id]} />)}
            </section>
        </main>
    </>);

    function getScale(image: HTMLImageElement) {
        setSize({ originalHeight: image.naturalHeight, originalWidth: image.naturalWidth });
    }
}
