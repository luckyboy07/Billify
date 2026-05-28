<?php

namespace App\Services;

use App\Models\Invoice;

class PdfService
{
    /**
     * Generate a PDF for the given invoice.
     * Install barryvdh/laravel-dompdf to enable PDF generation.
     */
    public function generateInvoicePdf(Invoice $invoice): string
    {
        throw new \RuntimeException('PDF generation requires barryvdh/laravel-dompdf. Run: composer require barryvdh/laravel-dompdf');
    }
}
