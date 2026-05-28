<?php

namespace App\Http\Controllers;

use App\Http\Requests\StorePaymentRequest;
use App\Models\Invoice;
use App\Models\Payment;
use Illuminate\Http\RedirectResponse;

class PaymentController extends Controller
{
    public function store(StorePaymentRequest $request, Invoice $invoice): RedirectResponse
    {
        $this->authorize('update', $invoice);

        $payment = $invoice->payments()->create(array_merge(
            $request->validated(),
            ['user_id' => $request->user()->id]
        ));

        if ($invoice->balanceDue() <= 0) {
            $invoice->update(['status' => 'paid', 'paid_at' => now()]);
        }

        Inertia()->flash('toast', ['type' => 'success', 'message' => 'Payment logged.']);

        return to_route('invoices.show', $invoice);
    }

    public function destroy(Invoice $invoice, Payment $payment): RedirectResponse
    {
        $this->authorize('update', $invoice);

        $payment->delete();

        if ($invoice->status === 'paid') {
            $invoice->update(['status' => 'sent', 'paid_at' => null]);
        }

        Inertia()->flash('toast', ['type' => 'success', 'message' => 'Payment removed.']);

        return to_route('invoices.show', $invoice);
    }
}
