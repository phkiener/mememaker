import Loader from "./CreatePage.loader";
import { NavLink } from "react-router";
import { useState } from "react";
import CaptionControl from "./CaptionControl";

export default function CreatePage() {
    const data = Loader.useData();

    if (!data) {
        return (<>404: Template does not exist.</>);
    }

    const [template, setTemplate] = useState(data);

    return (<>
        <header>
            {data.title}

            <NavLink to="/">All templates</NavLink>
        </header>

        <main>
            <section id="preview">
                <img src={template.imageUrl} alt={template.id} />
            </section>
            <section id="controls">
                {template.captions.map(c => <CaptionControl key={c.label} caption={c} />)}
            </section>
        </main>
        <footer></footer>
    </>);
}
