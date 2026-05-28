import { Head, Link } from '@inertiajs/react';
import { FileSignature, Plus } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { create, index } from '@/routes/contracts';

type Contract = {
    id: number;
    title: string;
    status: 'draft' | 'sent' | 'signed';
    created_at: string;
    client: { id: number; name: string };
};

const statusVariant: Record<string, 'default' | 'secondary' | 'outline'> = {
    draft: 'secondary',
    sent: 'default',
    signed: 'outline',
};

export default function ContractsIndex({ contracts }: { contracts: Contract[] }) {
    return (
        <>
            <Head title="Contracts" />

            <div className="flex flex-col gap-6 p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold">Contracts</h1>
                        <p className="text-sm text-muted-foreground">Manage your contracts</p>
                    </div>
                    <Button asChild>
                        <Link href={create().url}>
                            <Plus className="mr-2 h-4 w-4" />
                            New Contract
                        </Link>
                    </Button>
                </div>

                {contracts.length === 0 ? (
                    <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed p-12 text-center">
                        <FileSignature className="h-10 w-10 text-muted-foreground" />
                        <div>
                            <p className="font-medium">No contracts yet</p>
                            <p className="text-sm text-muted-foreground">Draft your first contract to get started.</p>
                        </div>
                        <Button asChild>
                            <Link href={create().url}>Create Contract</Link>
                        </Button>
                    </div>
                ) : (
                    <Card>
                        <CardContent className="divide-y p-0">
                            {contracts.map((contract) => (
                                <div key={contract.id} className="flex items-center justify-between px-4 py-4">
                                    <div>
                                        <p className="font-medium">{contract.title}</p>
                                        <p className="text-sm text-muted-foreground">{contract.client.name}</p>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Badge variant={statusVariant[contract.status]}>
                                            {contract.status.charAt(0).toUpperCase() + contract.status.slice(1)}
                                        </Badge>
                                        <span className="text-xs text-muted-foreground">{contract.created_at}</span>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                )}
            </div>
        </>
    );
}

ContractsIndex.layout = {
    breadcrumbs: [
        { title: 'Contracts', href: index().url },
    ],
};
