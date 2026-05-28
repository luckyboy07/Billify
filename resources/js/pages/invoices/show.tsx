import { Head, Link, router } from '@inertiajs/react';
import { Edit, Trash2 } from 'lucide-react';
import InvoiceStatusBadge from '@/components/invoice-status-badge';
import PaymentModal from '@/components/payment-modal';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { edit, index, show } from '@/routes/invoices';

type InvoiceItem = {
    id: number;
    description: string;
    quantity: string;
    unit_price: string;
    amount: string;
};

type Payment = {
    id: number;
    amount: string;
    payment_date: string;
    method: string | null;
    reference_number: string | null;
};

type Invoice = {
    id: number;
    invoice_number: string;
    status: string;
    issue_date: string;
    due_date: string;
    currency: string;
    subtotal: string;
    tax_rate: string;
    tax_amount: string;
    discount_type: string;
    discount_value: string;
    discount_amount: string;
    total: string;
    notes: string | null;
    client: { id: number; name: string; email: string | null };
    project: { id: number; name: string } | null;
    items: InvoiceItem[];
    payments: Payment[];
};

export default function InvoiceShow({ invoice }: { invoice: Invoice }) {
    const fmt = (val: string) => `${invoice.currency} ${Number(val).toFixed(2)}`;

    function handleDelete() {
        if (confirm('Delete this invoice? This cannot be undone.')) {
            router.delete(show({ invoice: invoice.id }).url);
        }
    }

    return (
        <>
            <Head title={invoice.invoice_number} />

            <div className="flex flex-col gap-6 p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold">{invoice.invoice_number}</h1>
                        <p className="text-sm text-muted-foreground">{invoice.client.name}</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <InvoiceStatusBadge status={invoice.status} />
                        <Button variant="outline" size="sm" asChild>
                            <Link href={edit({ invoice: invoice.id }).url}>
                                <Edit className="mr-1 h-4 w-4" /> Edit
                            </Link>
                        </Button>
                        <Button variant="destructive" size="sm" onClick={handleDelete}>
                            <Trash2 className="mr-1 h-4 w-4" /> Delete
                        </Button>
                        {(invoice.status === 'sent' || invoice.status === 'overdue') && (
                            <PaymentModal invoice={invoice} />
                        )}
                    </div>
                </div>

                <div className="grid gap-4 md:grid-cols-3 text-sm">
                    <div>
                        <p className="font-medium text-muted-foreground">Issue Date</p>
                        <p>{invoice.issue_date}</p>
                    </div>
                    <div>
                        <p className="font-medium text-muted-foreground">Due Date</p>
                        <p>{invoice.due_date}</p>
                    </div>
                    {invoice.project && (
                        <div>
                            <p className="font-medium text-muted-foreground">Project</p>
                            <p>{invoice.project.name}</p>
                        </div>
                    )}
                </div>

                <Card>
                    <CardContent className="p-0">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b bg-muted/50 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground">
                                    <th className="px-4 py-3">Description</th>
                                    <th className="px-4 py-3 text-right">Qty</th>
                                    <th className="px-4 py-3 text-right">Unit Price</th>
                                    <th className="px-4 py-3 text-right">Amount</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {invoice.items.map((item) => (
                                    <tr key={item.id}>
                                        <td className="px-4 py-3">{item.description}</td>
                                        <td className="px-4 py-3 text-right">{item.quantity}</td>
                                        <td className="px-4 py-3 text-right">{fmt(item.unit_price)}</td>
                                        <td className="px-4 py-3 text-right">{fmt(item.amount)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </CardContent>
                </Card>

                <div className="ml-auto w-full max-w-xs space-y-2 text-sm">
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span>{fmt(invoice.subtotal)}</span>
                    </div>
                    {Number(invoice.tax_rate) > 0 && (
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Tax ({invoice.tax_rate}%)</span>
                            <span>{fmt(invoice.tax_amount)}</span>
                        </div>
                    )}
                    {Number(invoice.discount_amount) > 0 && (
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Discount</span>
                            <span>-{fmt(invoice.discount_amount)}</span>
                        </div>
                    )}
                    <Separator />
                    <div className="flex justify-between font-semibold text-base">
                        <span>Total</span>
                        <span>{fmt(invoice.total)}</span>
                    </div>
                </div>

                {invoice.payments.length > 0 && (
                    <Card>
                        <CardHeader><CardTitle>Payments</CardTitle></CardHeader>
                        <CardContent className="divide-y p-0">
                            {invoice.payments.map((payment) => (
                                <div key={payment.id} className="flex items-center justify-between px-4 py-3 text-sm">
                                    <div>
                                        <p className="font-medium">{payment.payment_date}</p>
                                        {payment.method && <p className="text-xs text-muted-foreground">{payment.method}</p>}
                                        {payment.reference_number && <p className="text-xs text-muted-foreground">Ref: {payment.reference_number}</p>}
                                    </div>
                                    <span className="font-medium">{fmt(payment.amount)}</span>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                )}

                {invoice.notes && (
                    <Card>
                        <CardHeader><CardTitle>Notes</CardTitle></CardHeader>
                        <CardContent><p className="text-sm whitespace-pre-line">{invoice.notes}</p></CardContent>
                    </Card>
                )}
            </div>
        </>
    );
}

InvoiceShow.layout = {
    breadcrumbs: [
        { title: 'Invoices', href: index().url },
        { title: 'Invoice', href: '#' },
    ],
};
