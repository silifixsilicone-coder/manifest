<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CompanyDocument extends Model
{
    protected $fillable = [
        'company_id',
        'logo_path',
        'seal_path',
        'signature_path',
        'letterhead_bg_path',
        'favicon_path'
    ];

    public function company(): BelongsTo
    {
        return $this->belongsTo(Company::class);
    }
}
