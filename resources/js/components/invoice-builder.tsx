import { useEffect, useState } from 'react';
import { router } from '@inertiajs/react';
import { Plus, Trash2 } from 'lucide-react';
import CurrencySelector from '@/components/currency-selector';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { store } from '@/routes/invoices';

type Client = { id: number; name: string; currency: string };
type Project = { id: number; client_id: number; name: string };

type LineItem = {
    description: string;
    quantity: number;
    unit_price: number;
};

type InvoiceData = {
    id?: number;
    client_id: number;
    project_id: number | null;
    status?: string;
    issue_date: string;
    due_date: string;
    currency: string;
    tax_rate: number;
    discount_type: 'percent' | 'fixed';
    discount_value: number;
    notes: string;
    items: Array<{ id?: number; description: string; quantity: string; unit_price: string }>;
};

type Props = {
    clients: Client[];
    projects: Project[];
    invoice?: InvoiceData;
};

export default function InvoiceBuilder({ clients, projects, invoice }: Props) {
    const today = new Date().toISOString().split('T')[0];
    const defaultDue = new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0];

    const [clientId, setClientId] = useState<number | ''>(invoice?.client_id ?? '');
    const [projectId, setProjectId] = useState<number | ''>(invoice?.project_id ?? '');
    const [issueDate, setIssueDate] = useState(invoice?.issue_date ?? today);
    const [dueDate, setDueDate] = useState(invoice?.due_date ?? defaultDue);
    const [currency, setCurrency] = useState(invoice?.currency ?? 'USD');
    const [taxRate, setTaxRate] = useState(invoice?.tax_rate ?? 0);
    const [discountType, setDiscountType] = useState<'percent' | 'fixed'>(invoice?.discount_type ?? 'fixed');
    const [discountValue, setDiscountValue] = useState(invoice?.discount_value ?? 0);
    const [notes, setNotes] = useState(invoice?.notes ?? '');
    const [processing, setProcessing] = useState(false);

    const [items, setItems] = useState<LineItem[]>(
        invoice?.items.map((i) => ({
            description: i.description,
            quantity: Number(i.quantity),
            unit_price: Number(i.unit_price),
        })) ?? [{ description: '', quantity: 1, unit_price: 0 }]
    );

    const filteredProjects = projects.filter((p) => p.client_id === clientId);

    const subtotal = items.reduce((sum, item) => sum + item.quantity * item.unit_price, 0);
    const taxAmount = (subtotal * taxRate) / 100;
    const discountAmount = discountType === 'percent' ? (subtotal * discountValue) / 100 : discountValue;
    const total = subtotal + taxAmount - discountAmount;

    function addItem() {
        setItems([...items, { description: '', quantity: 1, unit_price: 0 }]);
    }

    function removeItem(index: number) {
        setItems(items.filter((_, i) => i !== index));
    }

    function updateItem(index: number, field: keyof LineItem, value: string | number) {
        setItems(items.map((item, i) => (i === index ? { ...item, [field]: value } : item)));
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setProcessing(true);

        const data = {
            client_id: clientId,
            project_id: projectId || null,
            issue_date: issueDate,
            due_date: dueDate,
            currency,
            tax_rate: taxRate,
            discount_type: discountType,
            discount_value: discountValue,
            notes,
            items: items.map((item) => ({
                description: item.description,
                quantity: item.quantity,
                unit_price: item.unit_price,
            })),
        };

        if (invoice?.id) {
            router.put(`/invoices/${invoice.id}`, data, { onFinish: () => setProcessing(false) });
        } else {
            router.post(store().url, data, { onFinish: () => setProcessing(false) });
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <Card>
                <CardContent className="grid gap-6 pt-6 md:grid-cols-2">
                    <div className="grid gap-2">
                        <Label htmlFor="client_id">Client *</Label>
                        <select
                            id="client_id"
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring"
                            value={clientId}
                            onChange={(e) => { setClientId(Number(e.target.value)); setProjectId(''); }}
                            required
                        >
                            <option value="">Select a client</option>
                            {clients.map((c) => (
                                <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                        </select>
                    </div>

                    {filteredProjects.length > 0 && (
                        <div className="grid gap-2">
                            <Label htmlFor="project_id">Project</Label>
                            <select
                                id="project_id"
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring"
                                value={projectId}
                                onChange={(e) => setProjectId(e.target.value ? Number(e.target.value) : '')}
                            >
                                <option value="">No project</option>
                                {filteredProjects.map((p) => (
                                    <option key={p.id} value={p.id}>{p.name}</option>
                                ))}
                            </select>
                        </div>
                    )}

                    <div className="grid gap-2">
                        <Label htmlFor="issue_date">Issue Date *</Label>
                        <Input id="issue_date" type="date" value={issueDate} onChange={(e) => setIssueDate(e.target.value)} required />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="due_date">Due Date *</Label>
                        <Input id="due_date" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} required />
                    </div>

                    <div className="grid gap-2">
                        <Label>Currency *</Label>
                        <CurrencySelector value={currency} onChange={setCurrency} />
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardContent className="pt-6">
                    <div className="mb-4 grid grid-cols-12 gap-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                        <span className="col-span-6">Description</span>
                        <span className="col-span-2 text-right">Qty</span>
                        <span className="col-span-3 text-right">Unit Price</span>
                        <span className="col-span-1" />
                    </div>
                    <div className="space-y-3">
                        {items.map((item, index) => (
                            <div key={index} className="grid grid-cols-12 items-center gap-2">
                                <div className="col-span-6">
                                    <Input
                                        placeholder="Description"
                                        value={item.description}
                                        onChange={(e) => updateItem(index, 'description', e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="col-span-2">
                                    <Input
                                        type="number"
                                        min="0.01"
                                        step="0.01"
                                        className="text-right"
                                        value={item.quantity}
                                        onChange={(e) => updateItem(index, 'quantity', parseFloat(e.target.value) || 0)}
                                        required
                                    />
                                </div>
                                <div className="col-span-3">
                                    <Input
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        className="text-right"
                                        value={item.unit_price}
                                        onChange={(e) => updateItem(index, 'unit_price', parseFloat(e.target.value) || 0)}
                                        required
                                    />
                                </div>
                                <div className="col-span-1 flex justify-end">
                                    <button
                                        type="button"
                                        onClick={() => removeItem(index)}
                                        disabled={items.length === 1}
                                        className="text-muted-foreground hover:text-destructive disabled:opacity-30"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <Button type="button" variant="outline" size="sm" onClick={addItem} className="mt-4">
                        <Plus className="mr-1 h-4 w-4" /> Add Line Item
                    </Button>
                </CardContent>
            </Card>

            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardContent className="grid gap-4 pt-6">
                        <div className="grid gap-2">
                            <Label htmlFor="tax_rate">Tax Rate (%)</Label>
                            <Input
                                id="tax_rate"
                                type="number"
                                min="0"
                                max="100"
                                step="0.01"
                                value={taxRate}
                                onChange={(e) => setTaxRate(parseFloat(e.target.value) || 0)}
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label>Discount</Label>
                            <div className="flex gap-2">
                                <Select value={discountType} onValueChange={(v) => setDiscountType(v as 'percent' | 'fixed')}>
                                    <SelectTrigger className="w-28">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="fixed">Fixed</SelectItem>
                                        <SelectItem value="percent">Percent</SelectItem>
                                    </SelectContent>
                                </Select>
                                <Input
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    value={discountValue}
                                    onChange={(e) => setDiscountValue(parseFloat(e.target.value) || 0)}
                                />
                            </div>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="notes">Notes</Label>
                            <textarea
                                id="notes"
                                rows={3}
                                className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                                placeholder="Payment terms, bank details, etc."
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                            />
                        </div>
                    </CardContent>
                </Card>

                <div className="flex flex-col gap-4">
                    <Card>
                        <CardContent className="space-y-3 pt-6 text-sm">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Subtotal</span>
                                <span>{currency} {subtotal.toFixed(2)}</span>
                            </div>
                            {taxRate > 0 && (
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Tax ({taxRate}%)</span>
                                    <span>{currency} {taxAmount.toFixed(2)}</span>
                                </div>
                            )}
                            {discountValue > 0 && (
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">
                                        Discount {discountType === 'percent' ? `(${discountValue}%)` : ''}
                                    </span>
                                    <span>-{currency} {discountAmount.toFixed(2)}</span>
                                </div>
                            )}
                            <Separator />
                            <div className="flex justify-between font-semibold text-base">
                                <span>Total</span>
                                <span>{currency} {total.toFixed(2)}</span>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex gap-3">
                        <Button type="submit" disabled={processing} className="flex-1">
                            {processing ? 'Saving...' : invoice?.id ? 'Update Invoice' : 'Create Invoice'}
                        </Button>
                        <Button type="button" variant="outline" onClick={() => history.back()}>
                            Cancel
                        </Button>
                    </div>
                </div>
            </div>
        </form>
    );
}
