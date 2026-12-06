import Loader from "./ListPage.loader";

export default function ListPage() {
    const data = Loader.useData();

    return (<>
        <p>Hello world</p>
        You have {data.length} templates!
    </>);
}
