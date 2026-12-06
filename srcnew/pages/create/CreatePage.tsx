import Loader from "./CreatePage.loader";

export default function CreatePage() {
    const data = Loader.useData();

    return (<>
        <p>Hello world</p>
        You have {data.length} templates!
    </>);
}
