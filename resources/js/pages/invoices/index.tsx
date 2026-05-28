import { Head, Link } from '@inertiajs/react';
import { Plus, Receipt } from 'lucide-react';
import InvoiceStatusBadge from '@/components/invoice-status-badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { create, index, show } from '@/routes/invoices';

type Invoice = {
    id: number;
    invoice_number: string;
    status: string;
    issue_date: string;
    due_date: string;
    total: string;
    currency: string;
    client: { id: number; name: string };
};

export default function InvoicesIndex({ invoices }: { invoices: Invoice[] }) {
    return (
        <>
            <Head title="Invoices" />

            <div className="flex flex-col gap-6 p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold">Invoices</h1>
                        <p className="text-sm text-muted-foreground">Manage your invoices</p>
                    </div>
                    <Button asChild>
                        <Link href={create().url}>
                            <Plus className="mr-2 h-4 w-4" />
                            New Invoice
                        </Link>
                    </Button>
                </div>

                {invoices.length === 0 ? (
                    <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed p-12 text-center">
                        <Receipt className="h-10 w-10 text-muted-foreground" />
                        <div>
                            <p className="font-medium">No invoices yet</p>
                            <p className="text-sm text-muted-foreground">Create your first invoice to get started.</p>
                        </div>
                        <Button asChild>
                            <Link href={create().url}>Create Invoice</Link>
                        </Button>
                    </div>
                ) : (
                    <Card>
                        <CardContent className="p-0">
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="border-b bg-muted/50 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground">
                                            <th className="px-4 py-3">Invoice</th>
                                            <th className="px-4 py-3">Client</th>
                                            <th className="px-4 py-3">Issue Date</th>
                                            <th className="px-4 py-3">Due Date</th>
                                            <th className="px-4 py-3">Status</th>
                                            <th className="px-4 py-3 text-right">Total</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y">
                                        {invoices.map((invoice) => (
                                            <tr key={invoice.id} className="hover:bg-muted/30">
                                                <td className="px-4 py-3">
                                                    <Link
                                                        href={show({ invoice: invoice.id }).url}
                                                        className="font-medium hover:underline"
                                                    >
                                                        {invoice.invoice_number}
                                                    </Link>
                                                </td>
                                                <td className="px-4 py-3 text-muted-foreground">{invoice.client.name}</td>
                                                <td className="px-4 py-3 text-muted-foreground">{invoice.issue_date}</td>
                                                <td className="px-4 py-3 text-muted-foreground">{invoice.due_date}</td>
                                                <td className="px-4 py-3">
                                                    <InvoiceStatusBadge status={invoice.status} />
                                                </td>
                                                <td className="px-4 py-3 text-right font-medium">
                                                    {invoice.currency} {Number(invoice.total).toFixed(2)}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </>
    );
}

InvoicesIndex.layout = {
    breadcrumbs: [
        { title: 'Invoices', href: index().url },
    ],
};
