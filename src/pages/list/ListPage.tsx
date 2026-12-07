import Loader from "./ListPage.loader";
import { NavLink } from "react-router";
import { Card, CardFooter, CardHeader, CardTitle } from "@/components/ui/card.tsx";
import { buttonVariants } from "@/components/ui/button.tsx";

export default function ListPage() {
    const data = Loader.useData();

    return (<>
        <main className="mx-auto max-w-screen-2xl px-6 py-10">
            <h1 className="text-3xl font-semibold tracking-tight">Mememaker</h1>

            <p className="mt-1 text-sm text-muted-foreground">{data.length} templates for you</p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
                {data.map((item) => (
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

            {/* Empty state */}
            {data.length === 0 && (
                <p className="mt-10 text-center text-sm text-muted-foreground">
                    No templates found.
                </p>
            )}
        </main>
    </>);
}
