import { Badge } from '@/components/ui/badge';

const config: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
    draft: { label: 'Draft', variant: 'secondary' },
    sent: { label: 'Sent', variant: 'default' },
    paid: { label: 'Paid', variant: 'outline' },
    overdue: { label: 'Overdue', variant: 'destructive' },
};

export default function InvoiceStatusBadge({ status }: { status: string }) {
    const { label, variant } = config[status] ?? { label: status, variant: 'secondary' };
    return <Badge variant={variant}>{label}</Badge>;
}
