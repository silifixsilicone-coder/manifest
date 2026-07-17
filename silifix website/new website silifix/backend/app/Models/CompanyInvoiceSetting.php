<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CompanyInvoiceSetting extends Model
{
    protected $fillable = [
        'company_id',
        'invoice_prefix',
        'challan_prefix',
        'quotation_prefix',
        'purchase_prefix',
        'credit_note_prefix',
        'debit_note_prefix',
        'start_number',
        'financial_year_format'
    ];

    public function company(): BelongsTo
    {
        return $this->belongsTo(Company::class);
    }
}
