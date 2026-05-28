<?php

namespace App\Services;

use App\Models\User;

class InvoiceNumberService
{
    public function generate(User $user): string
    {
        $user->increment('invoice_sequence');
        $user->refresh();

        $year = now()->year;
        $sequence = str_pad((string) $user->invoice_sequence, 4, '0', STR_PAD_LEFT);

        return "{$user->invoice_prefix}-{$year}-{$sequence}";
    }
}
