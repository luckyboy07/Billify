import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

type MonthlyRevenue = {
    month: string;
    total: number;
};

type Props = {
    data?: MonthlyRevenue[];
    currency?: string;
};

export default function EarningsChart({ data, currency = 'USD' }: Props) {
    if (!data) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Monthly Revenue</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-32 w-full" />
                    </div>
                </CardContent>
            </Card>
        );
    }

    const max = Math.max(...data.map((d) => d.total), 1);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Monthly Revenue</CardTitle>
            </CardHeader>
            <CardContent>
                {data.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No revenue data yet.</p>
                ) : (
                    <div className="flex items-end gap-2 h-40">
                        {data.map((d) => (
                            <div key={d.month} className="flex flex-1 flex-col items-center gap-1">
                                <span className="text-xs text-muted-foreground">
                                    {currency} {d.total.toFixed(0)}
                                </span>
                                <div
                                    className="w-full rounded-t bg-primary"
                                    style={{ height: `${(d.total / max) * 100}%`, minHeight: '4px' }}
                                />
                                <span className="text-xs text-muted-foreground">{d.month}</span>
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
