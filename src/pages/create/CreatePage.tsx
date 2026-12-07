import Loader from "./CreatePage.loader";
import { NavLink } from "react-router";
import { useState } from "react";
import CaptionControl from "./CaptionControl";
import classes from "./CreatePage.module.css";
import { Button } from "@/components/ui/button.tsx";

export default function CreatePage() {
    const data = Loader.useData();

    if (!data) {
        return (<>404: Template does not exist.</>);
    }

    const [template, setTemplate] = useState(data);

    return (<>
        <header className={classes.header}>
            <h2>{data.title}</h2>

            <NavLink to="/">All templates</NavLink>
        </header>

        <main className={classes.main}>
            <section className={classes.preview}>
                <img src={template.imageUrl} alt={template.id} />
            </section>
            <section className={classes.controls}>
                {template.captions.map(c => <CaptionControl key={c.label} caption={c} />)}

                <Button>Click me</Button>
            </section>
        </main>
        <footer></footer>
    </>);
}
