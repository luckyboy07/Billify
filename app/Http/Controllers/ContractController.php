<?php

namespace App\Http\Controllers;

use App\Models\Contract;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ContractController extends Controller
{
    public function index(Request $request): Response
    {
        $contracts = $request->user()->contracts()
            ->with('client:id,name')
            ->latest()
            ->get();

        return Inertia::render('contracts/index', [
            'contracts' => $contracts,
        ]);
    }

    public function create(Request $request): Response
    {
        return Inertia::render('contracts/create', [
            'clients' => $request->user()->clients()->select('id', 'name')->get(),
            'projects' => $request->user()->projects()->select('id', 'client_id', 'name')->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'client_id' => ['required', 'integer', 'exists:clients,id'],
            'project_id' => ['nullable', 'integer', 'exists:projects,id'],
            'title' => ['required', 'string', 'max:255'],
            'content' => ['required', 'string'],
        ]);

        $contract = $request->user()->contracts()->create($data);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Contract created.']);

        return to_route('contracts.index');
    }

    public function show(Request $request, Contract $contract): Response
    {
        $this->authorize('view', $contract);

        $contract->load(['client', 'project']);

        return Inertia::render('contracts/show', [
            'contract' => $contract,
        ]);
    }

    public function update(Request $request, Contract $contract): RedirectResponse
    {
        $this->authorize('update', $contract);

        $data = $request->validate([
            'title' => ['sometimes', 'string', 'max:255'],
            'content' => ['sometimes', 'string'],
            'status' => ['sometimes', 'in:draft,sent,signed'],
        ]);

        if (isset($data['status'])) {
            if ($data['status'] === 'sent' && $contract->status === 'draft') {
                $data['sent_at'] = now();
            }
            if ($data['status'] === 'signed' && ! $contract->signed_at) {
                $data['signed_at'] = now();
            }
        }

        $contract->update($data);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Contract updated.']);

        return to_route('contracts.index');
    }

    public function destroy(Contract $contract): RedirectResponse
    {
        $this->authorize('delete', $contract);

        $contract->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Contract deleted.']);

        return to_route('contracts.index');
    }
}
