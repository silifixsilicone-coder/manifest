<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Product extends Model
{
    protected $fillable = [
        'name', 
        'sku', 
        'category', 
        'hsn', 
        'gst_rate', 
        'unit', 
        'pieces_per_box', 
        'stock_boxes'
    ];

    /**
     * Append the calculated virtual field.
     */
    protected $appends = ['total_pieces'];

    /**
     * Accessor: Automatically calculate total pieces in stock
     * 150 boxes * 24 pieces/box = 3600 pieces.
     *
     * @return int
     */
    public function getTotalPiecesAttribute(): int
    {
        return $this->stock_boxes * $this->pieces_per_box;
    }

    /**
     * Relationship with invoice items
     */
    public function invoiceItems(): HasMany
    {
        return $this->hasMany(InvoiceItem::class);
    }
}
