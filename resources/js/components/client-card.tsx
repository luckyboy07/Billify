import { Link } from '@inertiajs/react';
import { Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { show } from '@/routes/clients';

type Client = {
    id: number;
    name: string;
    email: string | null;
    phone: string | null;
    currency: string;
    invoices_count: number;
};

export default function ClientCard({ client }: { client: Client }) {
    return (
        <Link href={show({ client: client.id }).url}>
            <Card className="transition-shadow hover:shadow-md">
                <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                    <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted">
                            <Users className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <div>
                            <p className="font-semibold leading-none">{client.name}</p>
                            {client.email && (
                                <p className="text-xs text-muted-foreground">{client.email}</p>
                            )}
                        </div>
                    </div>
                    <Badge variant="outline">{client.currency}</Badge>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">
                        {client.invoices_count} invoice{client.invoices_count !== 1 ? 's' : ''}
                    </p>
                </CardContent>
            </Card>
        </Link>
    );
}
