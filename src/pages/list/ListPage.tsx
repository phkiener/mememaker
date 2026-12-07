import Loader from "./ListPage.loader";
import { NavLink } from "react-router";

export default function ListPage() {
    const data = Loader.useData();

    return (<>
        {data.length} templates:
        <br />
        <br />
        {data.map(t => <><NavLink to={`/create/${t.id}`}>{t.title}</NavLink></>)}
    </>);
}
