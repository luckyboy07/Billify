import { Head, Link } from '@inertiajs/react';
import { FileText, FolderOpen } from 'lucide-react';
import InvoiceStatusBadge from '@/components/invoice-status-badge';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { index, show } from '@/routes/clients';
import { index as invoicesIndex } from '@/routes/invoices';

type Invoice = {
    id: number;
    invoice_number: string;
    status: string;
    total: string;
    due_date: string;
    currency: string;
};

type Project = { id: number; name: string };

type Client = {
    id: number;
    name: string;
    email: string | null;
    phone: string | null;
    address: string | null;
    currency: string;
    notes: string | null;
    invoices: Invoice[];
    projects: Project[];
};

export default function ClientShow({ client }: { client: Client }) {
    return (
        <>
            <Head title={client.name} />

            <div className="flex flex-col gap-6 p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold">{client.name}</h1>
                        <p className="text-sm text-muted-foreground">{client.email}</p>
                    </div>
                    <div className="flex gap-2">
                        <Badge variant="outline">{client.currency}</Badge>
                    </div>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                    {client.phone && (
                        <Card>
                            <CardHeader><CardTitle className="text-sm">Phone</CardTitle></CardHeader>
                            <CardContent><p className="text-sm">{client.phone}</p></CardContent>
                        </Card>
                    )}
                    {client.address && (
                        <Card>
                            <CardHeader><CardTitle className="text-sm">Address</CardTitle></CardHeader>
                            <CardContent><p className="text-sm whitespace-pre-line">{client.address}</p></CardContent>
                        </Card>
                    )}
                    {client.notes && (
                        <Card>
                            <CardHeader><CardTitle className="text-sm">Notes</CardTitle></CardHeader>
                            <CardContent><p className="text-sm">{client.notes}</p></CardContent>
                        </Card>
                    )}
                </div>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="flex items-center gap-2">
                            <FileText className="h-4 w-4" />
                            Recent Invoices
                        </CardTitle>
                        <Button variant="outline" size="sm" asChild>
                            <Link href={invoicesIndex().url}>View all</Link>
                        </Button>
                    </CardHeader>
                    <CardContent>
                        {client.invoices.length === 0 ? (
                            <p className="text-sm text-muted-foreground">No invoices yet.</p>
                        ) : (
                            <div className="divide-y">
                                {client.invoices.map((invoice) => (
                                    <div key={invoice.id} className="flex items-center justify-between py-3">
                                        <div>
                                            <p className="text-sm font-medium">{invoice.invoice_number}</p>
                                            <p className="text-xs text-muted-foreground">Due {invoice.due_date}</p>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <InvoiceStatusBadge status={invoice.status} />
                                            <span className="text-sm font-medium">
                                                {invoice.currency} {Number(invoice.total).toFixed(2)}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                {client.projects.length > 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <FolderOpen className="h-4 w-4" />
                                Projects
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="divide-y">
                                {client.projects.map((project) => (
                                    <div key={project.id} className="py-3">
                                        <p className="text-sm font-medium">{project.name}</p>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </>
    );
}

ClientShow.layout = {
    breadcrumbs: [
        { title: 'Clients', href: index().url },
        { title: 'Client', href: '#' },
    ],
};
