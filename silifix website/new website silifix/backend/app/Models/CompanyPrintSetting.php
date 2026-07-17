<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CompanyPrintSetting extends Model
{
    protected $fillable = [
        'company_id',
        'show_logo',
        'show_bank_details',
        'show_qr_code',
        'show_signature',
        'show_seal',
        'show_terms',
        'show_declaration',
        'terms_conditions',
        'declaration',
        'footer_note',
        'facebook',
        'instagram',
        'linkedin',
        'youtube'
    ];

    protected $casts = [
        'show_logo' => 'boolean',
        'show_bank_details' => 'boolean',
        'show_qr_code' => 'boolean',
        'show_signature' => 'boolean',
        'show_seal' => 'boolean',
        'show_terms' => 'boolean',
        'show_declaration' => 'boolean'
    ];

    public function company(): BelongsTo
    {
        return $this->belongsTo(Company::class);
    }
}
