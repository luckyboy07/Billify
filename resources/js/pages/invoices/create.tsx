import { Head } from '@inertiajs/react';
import InvoiceBuilder from '@/components/invoice-builder';
import { create, index } from '@/routes/invoices';

type Client = { id: number; name: string; currency: string };
type Project = { id: number; client_id: number; name: string };

type PageProps = {
    clients: Client[];
    projects: Project[];
    invoice?: {
        id: number;
        client_id: number;
        project_id: number | null;
        status: string;
        issue_date: string;
        due_date: string;
        currency: string;
        tax_rate: string;
        discount_type: string;
        discount_value: string;
        notes: string | null;
        items: Array<{ id: number; description: string; quantity: string; unit_price: string }>;
    };
};

export default function InvoiceCreate({ clients, projects, invoice }: PageProps) {
    const isEditing = !!invoice;

    return (
        <>
            <Head title={isEditing ? 'Edit Invoice' : 'New Invoice'} />
            <div className="p-6">
                <div className="mb-6">
                    <h1 className="text-2xl font-semibold">{isEditing ? 'Edit Invoice' : 'New Invoice'}</h1>
                    <p className="text-sm text-muted-foreground">
                        {isEditing ? `Editing ${invoice.id}` : 'Fill in the details below to create a new invoice.'}
                    </p>
                </div>
                <InvoiceBuilder clients={clients} projects={projects} invoice={invoice} />
            </div>
        </>
    );
}

InvoiceCreate.layout = {
    breadcrumbs: [
        { title: 'Invoices', href: index().url },
        { title: 'New Invoice', href: create().url },
    ],
};
