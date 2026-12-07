import Loader from "./CreatePage.loader";
import { NavLink } from "react-router";
import { useState } from "react";
import CaptionControl from "./CaptionControl";
import { buttonVariants } from "@/components/ui/button.tsx";
import * as Lucide from "lucide-react";

export default function CreatePage() {
    const data = Loader.useData();

    if (!data) {
        return (<>404: Template does not exist.</>);
    }

    const [template, setTemplate] = useState(data);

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
                <img src={template.imageUrl} alt={template.id} className="w-full h-full object-contain" />
            </section>
            <section className="grow flex flex-col gap-4 items-stretch pr-4 overflow-y-auto">
                {template.captions.map(c => <CaptionControl key={c.label} caption={c} />)}
            </section>
        </main>
        <footer></footer>
    </>);
}
