import { Head, Link } from '@inertiajs/react';
import { Plus, Users } from 'lucide-react';
import ClientCard from '@/components/client-card';
import { Button } from '@/components/ui/button';
import { create as createRoute, index } from '@/routes/clients';

type Client = {
    id: number;
    name: string;
    email: string | null;
    phone: string | null;
    currency: string;
    invoices_count: number;
};

export default function ClientsIndex({ clients }: { clients: Client[] }) {
    return (
        <>
            <Head title="Clients" />

            <div className="flex flex-col gap-6 p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold">Clients</h1>
                        <p className="text-sm text-muted-foreground">Manage your clients</p>
                    </div>
                    <Button asChild>
                        <Link href={createRoute().url}>
                            <Plus className="mr-2 h-4 w-4" />
                            Add Client
                        </Link>
                    </Button>
                </div>

                {clients.length === 0 ? (
                    <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed p-12 text-center">
                        <Users className="h-10 w-10 text-muted-foreground" />
                        <div>
                            <p className="font-medium">No clients yet</p>
                            <p className="text-sm text-muted-foreground">Add your first client to get started.</p>
                        </div>
                    </div>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {clients.map((client) => (
                            <ClientCard key={client.id} client={client} />
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}

ClientsIndex.layout = {
    breadcrumbs: [
        { title: 'Clients', href: index().url },
    ],
};
