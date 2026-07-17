<?php

namespace App\Http\Controllers;

use App\Models\Invoice;
use App\Models\InvoiceItem;
use App\Models\Quotation;
use App\Models\DeliveryChallan;
use App\Models\DeliveryChallanItem;
use App\Models\Product;
use App\Models\Customer;
use App\Models\AuditLog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class InvoiceController extends Controller
{
    /**
     * Store a manual invoice and atomically deduct product stock boxes.
     */
    public function store(Request $request)
    {
        $request->validate([
            'customer_name' => 'required|string',
            'customer_gstin' => 'required|string|size:15',
            'billing_address' => 'required|string',
            'state_code' => 'required|string',
            'transport' => 'nullable|numeric',
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|exists:products,id',
            'items.*.box_qty' => 'required|integer|min:1',
            'items.*.rate' => 'required|numeric|min:0',
        ]);

        try {
            return DB::transaction(function () use ($request) {
                
                // 1. Generate Invoice Number (INV-YYYY-XXX format)
                $year = date('Y');
                $count = Invoice::whereYear('created_at', $year)->count() + 1;
                $invoiceId = 'INV-' . $year . '-' . str_pad($count, 3, '0', STR_PAD_LEFT);

                $subtotal = 0;
                $itemsToInsert = [];

                // 2. Loop items, verify stock availability, deduct stock boxes
                foreach ($request->items as $itemData) {
                    $product = Product::findOrFail($itemData['product_id']);
                    
                    // Atomic stock check and deduction
                    if ($product->stock_boxes < $itemData['box_qty']) {
                        throw new \Exception("Insufficient stock for SKU: {$product->sku}. Current stock: {$product->stock_boxes} boxes.");
                    }
                    
                    // Deduct stock boxes
                    $oldStock = $product->stock_boxes;
                    $product->stock_boxes -= $itemData['box_qty'];
                    $product->save();

                    // Calculate items math
                    $amount = $itemData['box_qty'] * $itemData['rate'];
                    $subtotal += $amount;

                    $itemsToInsert[] = [
                        'product_id' => $product->id,
                        'description' => $product->name,
                        'hsn' => $product->hsn,
                        'gst_rate' => $product->gst_rate,
                        'box_qty' => $itemData['box_qty'],
                        'pieces_per_box' => $product->pieces_per_box,
                        'total_pieces' => $itemData['box_qty'] * $product->pieces_per_box,
                        'rate' => $itemData['rate'],
                        'amount' => $amount
                    ];

                    // Log stock change in audit logs
                    AuditLog::create([
                        'user' => $request->user()->name ?? 'System',
                        'action' => 'Stock Deducted',
                        'details' => "SKU {$product->sku}: {$oldStock} -> {$product->stock_boxes} Boxes on Invoice {$invoiceId}"
                    ]);
                }

                // Calculate GST Split (Intrastate MH vs Interstate)
                $gstRate = 18.00; // 18% standard rate
                $gstAmount = $subtotal * ($gstRate / 100);
                $isIntrastate = $request->state_code === '27'; // MH is code 27

                $cgst = $isIntrastate ? ($gstAmount / 2) : 0;
                $sgst = $isIntrastate ? ($gstAmount / 2) : 0;
                $igst = !$isIntrastate ? $gstAmount : 0;

                $transport = $request->transport ?? 0;
                $grandTotal = $subtotal + $gstAmount + $transport;

                // 3. Create Invoice Record
                $invoice = Invoice::create([
                    'id' => $invoiceId,
                    'customer_name' => $request->customer_name,
                    'customer_gstin' => $request->customer_gstin,
                    'date' => date('Y-m-d'),
                    'billing_address' => $request->billing_address,
                    'state_code' => $request->state_code,
                    'subtotal' => $subtotal,
                    'cgst' => $cgst,
                    'sgst' => $sgst,
                    'igst' => $igst,
                    'transport' => $transport,
                    'grand_total' => $grandTotal,
                    'status' => 'Unpaid'
                ]);

                // Create invoice items
                foreach ($itemsToInsert as $item) {
                    $invoice->items()->create($item);
                }

                // 4. Update Customer balance
                $customer = Customer::where('company_name', $request->customer_name)->first();
                if ($customer) {
                    $customer->balance += $grandTotal;
                    $customer->save();
                }

                // 5. Automatically Create Delivery Challan
                $dcCount = DeliveryChallan::whereYear('created_at', $year)->count() + 1;
                $dcId = 'DC-' . $year . '-' . str_pad($dcCount, 3, '0', STR_PAD_LEFT);
                
                $dc = DeliveryChallan::create([
                    'id' => $dcId,
                    'invoice_id' => $invoice->id,
                    'customer_name' => $invoice->customer_name,
                    'date' => date('Y-m-d'),
                    'status' => 'Delivered'
                ]);

                foreach ($itemsToInsert as $item) {
                    $dc->items()->create([
                        'description' => $item['description'],
                        'box_qty' => $item['box_qty'],
                        'total_pieces' => $item['total_pieces']
                    ]);
                }

                AuditLog::create([
                    'user' => $request->user()->name ?? 'System',
                    'action' => 'Invoice & Challan Created',
                    'details' => "Invoice {$invoiceId} & Challan {$dcId} generated for client: {$request->customer_name}."
                ]);

                return response()->json([
                    'message' => 'Invoice and Delivery Challan generated successfully.',
                    'invoice_id' => $invoice->id,
                    'challan_id' => $dc->id,
                    'grand_total' => $grandTotal
                ], 201);
            });

        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Invoice generation failed.',
                'details' => $e->getMessage()
            ], 500);
        }
    }
}
