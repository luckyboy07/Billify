import { Form, Head } from '@inertiajs/react';
import ContractController from '@/actions/App/Http/Controllers/ContractController';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { create, index } from '@/routes/contracts';

type Client = { id: number; name: string };
type Project = { id: number; client_id: number; name: string };

export default function ContractCreate({
    clients,
    projects,
}: {
    clients: Client[];
    projects: Project[];
}) {
    return (
        <>
            <Head title="New Contract" />

            <div className="p-6">
                <div className="mb-6">
                    <h1 className="text-2xl font-semibold">New Contract</h1>
                    <p className="text-sm text-muted-foreground">Draft a new contract for a client.</p>
                </div>

                <Form {...ContractController.store.form()} className="max-w-2xl space-y-6">
                    {({ errors, processing }) => (
                        <>
                            <div className="grid gap-2">
                                <Label htmlFor="client_id">Client</Label>
                                <select
                                    id="client_id"
                                    name="client_id"
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring"
                                    required
                                >
                                    <option value="">Select a client</option>
                                    {clients.map((client) => (
                                        <option key={client.id} value={client.id}>{client.name}</option>
                                    ))}
                                </select>
                                {errors.client_id && <p className="text-sm text-destructive">{errors.client_id}</p>}
                            </div>

                            {projects.length > 0 && (
                                <div className="grid gap-2">
                                    <Label htmlFor="project_id">Project (optional)</Label>
                                    <select
                                        id="project_id"
                                        name="project_id"
                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring"
                                    >
                                        <option value="">No project</option>
                                        {projects.map((project) => (
                                            <option key={project.id} value={project.id}>{project.name}</option>
                                        ))}
                                    </select>
                                </div>
                            )}

                            <div className="grid gap-2">
                                <Label htmlFor="title">Title</Label>
                                <Input id="title" name="title" placeholder="e.g. Freelance Web Design Contract" required />
                                {errors.title && <p className="text-sm text-destructive">{errors.title}</p>}
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="content">Contract Content</Label>
                                <textarea
                                    id="content"
                                    name="content"
                                    rows={16}
                                    placeholder="Write your contract terms here..."
                                    className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                                    required
                                />
                                {errors.content && <p className="text-sm text-destructive">{errors.content}</p>}
                            </div>

                            <div className="flex gap-3">
                                <Button type="submit" disabled={processing}>
                                    {processing ? 'Saving...' : 'Save Contract'}
                                </Button>
                                <Button type="button" variant="outline" onClick={() => history.back()}>
                                    Cancel
                                </Button>
                            </div>
                        </>
                    )}
                </Form>
            </div>
        </>
    );
}

ContractCreate.layout = {
    breadcrumbs: [
        { title: 'Contracts', href: index().url },
        { title: 'New Contract', href: create().url },
    ],
};
