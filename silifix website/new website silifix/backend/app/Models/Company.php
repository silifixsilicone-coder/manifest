<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Company extends Model
{
    protected $fillable = [
        'name',
        'legal_name',
        'business_type',
        'owner_name',
        'contact_person',
        'mobile',
        'alt_mobile',
        'email',
        'website',
        
        // Address Group
        'address_line1',
        'address_line2',
        'city',
        'district',
        'state',
        'country',
        'pin_code',

        // Taxes
        'gst_number',
        'pan_number',
        'cin_number',
        'msme_number',
        'iec_number',

        // Status
        'is_active',
        'is_default'
    ];

    /**
     * Relationship: Bank details
     */
    public function bankDetails(): HasOne
    {
        return $this->hasOne(CompanyBankDetail::class);
    }

    /**
     * Relationship: Documents branding path
     */
    public function documents(): HasOne
    {
        return $this->hasOne(CompanyDocument::class);
    }

    /**
     * Relationship: Invoice custom settings and prefix formats
     */
    public function invoiceSettings(): HasOne
    {
        return $this->hasOne(CompanyInvoiceSetting::class);
    }

    /**
     * Relationship: PDF Print styling configurations
     */
    public function printSettings(): HasOne
    {
        return $this->hasOne(CompanyPrintSetting::class);
    }

    /**
     * Relationships: Filtered data assets
     */
    public function products(): HasMany
    {
        return $this->hasMany(Product::class);
    }

    public function leads(): HasMany
    {
        return $this->hasMany(Lead::class);
    }

    public function invoices(): HasMany
    {
        return $this->hasMany(Invoice::class);
    }
}
