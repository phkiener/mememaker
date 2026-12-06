import Loader from "./CreatePage.loader";

export default function CreatePage() {
    const data = Loader.useData();

    return (<>
        You have the {data?.id} template active
    </>);
}
