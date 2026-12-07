import Loader from "./ListPage.loader";
import { NavLink } from "react-router";
import { Card, CardFooter, CardHeader, CardTitle } from "@/components/ui/card.tsx";
import { Button, buttonVariants } from "@/components/ui/button.tsx";
import { useMemo, useState } from "react";
import type { Template } from "@/templates";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group.tsx";
import * as Lucide from "lucide-react";

export default function ListPage() {
    const data = Loader.useData();
    const [search, setSearch] = useState<string>("");

    const filteredData = useMemo(() => filterData(data, search), [data, search]);

    return (<>
        <main className="mx-auto max-w-screen-2xl px-6 py-10">
            <h1 className="text-3xl font-semibold tracking-tight">Mememaker</h1>

            <p className="mt-1 text-sm text-muted-foreground">
                {filteredData.length === 1 && <>1 template for you</>}
                {filteredData.length !== 1 && <>{filteredData.length} templates for you</>}
            </p>

            <InputGroup className="mx-auto mt-1 max-w-xs">
                <InputGroupInput placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
                <InputGroupAddon>
                    <Lucide.Search />
                </InputGroupAddon>
                <InputGroupAddon align="inline-end">
                    {search !== "" && <Button size="icon-sm" variant="ghost" onClick={() => setSearch("")}><Lucide.X /></Button> }
                </InputGroupAddon>
            </InputGroup>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
                {filteredData.map((item) => (
                    <Card key={item.id} className="cursor-pointer transition-shadow hover:shadow-md">

                        <div className="aspect-[5/6] w-full bg-muted">
                            <img
                                src={item.imageUrl}
                                alt={item.title}
                                loading="lazy"
                                className="h-full w-full object-contain"
                            />
                        </div>

                        <CardHeader>
                            <CardTitle>{item.title}</CardTitle>
                        </CardHeader>

                        <CardFooter>
                            <NavLink to={`/create/${item.id}`} className={`${buttonVariants()} w-full`}>Caption</NavLink>
                        </CardFooter>
                    </Card>
                ))}
            </div>

            {filteredData.length === 0 && (
                <p className="mt-10 text-center text-sm text-muted-foreground">
                    No templates found.
                </p>
            )}
        </main>
    </>);
}

function filterData(templates: Template[], searchText: string): Template[] {
    if (searchText === "") {
        return templates;
    }

    return templates.filter(t => t.title.toLowerCase().includes(searchText.toLowerCase()));
}
