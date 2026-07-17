<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CompanyBankDetail extends Model
{
    protected $fillable = [
        'company_id',
        'bank_name',
        'account_holder_name',
        'account_number',
        'ifsc_code',
        'branch',
        'swift_code',
        'upi_id',
        'qr_code_path'
    ];

    public function company(): BelongsTo
    {
        return $this->belongsTo(Company::class);
    }
}
