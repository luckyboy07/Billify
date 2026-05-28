import { useState } from 'react';
import { Form } from '@inertiajs/react';
import { DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type Invoice = { id: number; currency: string; total: string };

const PAYMENT_METHODS = ['Wise', 'Bank Transfer', 'GCash', 'PayPal', 'Cash', 'Credit Card', 'Other'];

export default function PaymentModal({ invoice }: { invoice: Invoice }) {
    const [open, setOpen] = useState(false);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button size="sm">
                    <DollarSign className="mr-1 h-4 w-4" />
                    Log Payment
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Log Payment</DialogTitle>
                </DialogHeader>
                <Form
                    action={`/invoices/${invoice.id}/payments`}
                    method="post"
                    resetOnSuccess
                    options={{ onSuccess: () => setOpen(false) }}
                    className="space-y-4"
                >
                    {({ errors, processing }) => (
                        <>
                            <div className="grid gap-2">
                                <Label htmlFor="amount">Amount ({invoice.currency})</Label>
                                <Input
                                    id="amount"
                                    name="amount"
                                    type="number"
                                    step="0.01"
                                    min="0.01"
                                    defaultValue={invoice.total}
                                    required
                                />
                                {errors.amount && <p className="text-sm text-destructive">{errors.amount}</p>}
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="payment_date">Payment Date</Label>
                                <Input
                                    id="payment_date"
                                    name="payment_date"
                                    type="date"
                                    defaultValue={new Date().toISOString().split('T')[0]}
                                    required
                                />
                                {errors.payment_date && <p className="text-sm text-destructive">{errors.payment_date}</p>}
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="method">Payment Method</Label>
                                <select
                                    id="method"
                                    name="method"
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring"
                                >
                                    <option value="">Select method</option>
                                    {PAYMENT_METHODS.map((m) => (
                                        <option key={m} value={m}>{m}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="reference_number">Reference / Transaction ID</Label>
                                <Input id="reference_number" name="reference_number" placeholder="Optional" />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="notes">Notes</Label>
                                <Input id="notes" name="notes" placeholder="Optional" />
                            </div>

                            <div className="flex justify-end gap-2">
                                <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                                    Cancel
                                </Button>
                                <Button type="submit" disabled={processing}>
                                    {processing ? 'Saving...' : 'Save Payment'}
                                </Button>
                            </div>
                        </>
                    )}
                </Form>
            </DialogContent>
        </Dialog>
    );
}
