<?php

namespace App\Http\Controllers;

use App\Models\Invoice;
use App\Models\InvoiceItem;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class InvoiceItemController extends Controller
{
    public function store(Request $request, Invoice $invoice): JsonResponse
    {
        $this->authorize('update', $invoice);

        $data = $request->validate([
            'description' => ['required', 'string', 'max:500'],
            'quantity' => ['required', 'numeric', 'min:0.01'],
            'unit_price' => ['required', 'numeric', 'min:0'],
        ]);

        $data['amount'] = $data['quantity'] * $data['unit_price'];
        $data['sort_order'] = $invoice->items()->count();

        $item = $invoice->items()->create($data);

        return response()->json($item);
    }

    public function update(Request $request, Invoice $invoice, InvoiceItem $item): JsonResponse
    {
        $this->authorize('update', $invoice);

        $data = $request->validate([
            'description' => ['sometimes', 'string', 'max:500'],
            'quantity' => ['sometimes', 'numeric', 'min:0.01'],
            'unit_price' => ['sometimes', 'numeric', 'min:0'],
        ]);

        if (isset($data['quantity']) || isset($data['unit_price'])) {
            $data['amount'] = ($data['quantity'] ?? $item->quantity) * ($data['unit_price'] ?? $item->unit_price);
        }

        $item->update($data);

        return response()->json($item->fresh());
    }

    public function destroy(Invoice $invoice, InvoiceItem $item): JsonResponse
    {
        $this->authorize('update', $invoice);

        $item->delete();

        return response()->json(['deleted' => true]);
    }
}
