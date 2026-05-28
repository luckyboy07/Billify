<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreInvoiceRequest;
use App\Http\Requests\UpdateInvoiceRequest;
use App\Models\Invoice;
use App\Services\InvoiceNumberService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class InvoiceController extends Controller
{
    public function __construct(private readonly InvoiceNumberService $invoiceNumberService) {}

    public function index(Request $request): Response
    {
        $invoices = $request->user()->invoices()
            ->with('client:id,name,currency')
            ->latest()
            ->get();

        return Inertia::render('invoices/index', [
            'invoices' => $invoices,
        ]);
    }

    public function create(Request $request): Response
    {
        return Inertia::render('invoices/create', [
            'clients' => $request->user()->clients()->select('id', 'name', 'currency')->get(),
            'projects' => $request->user()->projects()->select('id', 'client_id', 'name')->get(),
        ]);
    }

    public function store(StoreInvoiceRequest $request): RedirectResponse
    {
        $data = $request->validated();
        $items = $data['items'];
        unset($data['items']);

        $data['invoice_number'] = $this->invoiceNumberService->generate($request->user());
        $data['user_id'] = $request->user()->id;

        $subtotal = collect($items)->sum(fn ($item) => $item['quantity'] * $item['unit_price']);
        $taxAmount = round($subtotal * ($data['tax_rate'] ?? 0) / 100, 2);
        $discountAmount = $this->calculateDiscount($subtotal, $data);
        $data['subtotal'] = $subtotal;
        $data['tax_amount'] = $taxAmount;
        $data['discount_amount'] = $discountAmount;
        $data['total'] = $subtotal + $taxAmount - $discountAmount;

        $invoice = Invoice::create($data);

        foreach ($items as $index => $item) {
            $invoice->items()->create([
                'description' => $item['description'],
                'quantity' => $item['quantity'],
                'unit_price' => $item['unit_price'],
                'amount' => $item['quantity'] * $item['unit_price'],
                'sort_order' => $index,
            ]);
        }

        Inertia::flash('toast', ['type' => 'success', 'message' => "Invoice {$invoice->invoice_number} created."]);

        return to_route('invoices.show', $invoice);
    }

    public function show(Request $request, Invoice $invoice): Response
    {
        $this->authorize('view', $invoice);

        $invoice->load(['client', 'project', 'items', 'payments']);

        return Inertia::render('invoices/show', [
            'invoice' => $invoice,
        ]);
    }

    public function edit(Request $request, Invoice $invoice): Response
    {
        $this->authorize('update', $invoice);

        $invoice->load('items');

        return Inertia::render('invoices/create', [
            'invoice' => $invoice,
            'clients' => $request->user()->clients()->select('id', 'name', 'currency')->get(),
            'projects' => $request->user()->projects()->select('id', 'client_id', 'name')->get(),
        ]);
    }

    public function update(UpdateInvoiceRequest $request, Invoice $invoice): RedirectResponse
    {
        $this->authorize('update', $invoice);

        $data = $request->validated();
        $items = $data['items'] ?? null;
        unset($data['items']);

        if ($items !== null) {
            $subtotal = collect($items)->sum(fn ($item) => $item['quantity'] * $item['unit_price']);
            $taxAmount = round($subtotal * ($data['tax_rate'] ?? $invoice->tax_rate) / 100, 2);
            $discountAmount = $this->calculateDiscount($subtotal, array_merge($invoice->toArray(), $data));
            $data['subtotal'] = $subtotal;
            $data['tax_amount'] = $taxAmount;
            $data['discount_amount'] = $discountAmount;
            $data['total'] = $subtotal + $taxAmount - $discountAmount;

            $invoice->items()->delete();
            foreach ($items as $index => $item) {
                $invoice->items()->create([
                    'description' => $item['description'],
                    'quantity' => $item['quantity'],
                    'unit_price' => $item['unit_price'],
                    'amount' => $item['quantity'] * $item['unit_price'],
                    'sort_order' => $index,
                ]);
            }
        }

        $invoice->update($data);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Invoice updated.']);

        return to_route('invoices.show', $invoice);
    }

    public function destroy(Invoice $invoice): RedirectResponse
    {
        $this->authorize('delete', $invoice);

        $invoice->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Invoice deleted.']);

        return to_route('invoices.index');
    }

    /** @param array<string, mixed> $data */
    private function calculateDiscount(float $subtotal, array $data): float
    {
        $type = $data['discount_type'] ?? 'fixed';
        $value = (float) ($data['discount_value'] ?? 0);

        return $type === 'percent' ? round($subtotal * $value / 100, 2) : $value;
    }
}
