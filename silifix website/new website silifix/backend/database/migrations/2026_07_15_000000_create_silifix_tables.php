<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations for the Silifix CRM + ERP schema.
     */
    public function up(): void
    {
        // 1. Users Table (Sanctum roles)
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email')->unique();
            $table->string('password');
            $table->enum('role', ['Admin', 'Sales', 'Accountant', 'Store Manager'])->default('Sales');
            $table->rememberToken();
            $table->timestamps();
        });

        // 2. Products Table
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('sku')->unique();
            $table->string('category');
            $table->string('hsn', 10);
            $table->decimal('gst_rate', 5, 2)->default(18.00);
            $table->string('unit')->default('Box');
            $table->integer('pieces_per_box')->default(24);
            $table->integer('stock_boxes')->default(0); // Holds physical boxes count
            $table->timestamps();
        });

        // 3. Leads Table (CRM)
        Schema::create('leads', function (Blueprint $table) {
            $table->string('id')->primary(); // LD-2026-001 format
            $table->string('name');
            $table->string('contact_person')->nullable();
            $table->string('email');
            $table->string('phone', 20);
            $table->string('location')->nullable();
            $table->string('product_interested')->nullable();
            $table->integer('qty_requested')->default(0);
            $table->enum('status', ['New', 'Contacted', 'Follow-up', 'Quotation Sent', 'Negotiation', 'Won', 'Lost'])->default('New');
            $table->text('notes')->nullable();
            $table->date('date');
            $table->timestamps();
        });

        // 4. Customers Table (relational billing profiles)
        Schema::create('customers', function (Blueprint $table) {
            $table->string('id')->primary(); // CUST-001 format
            $table->string('company_name');
            $table->string('gstin', 15)->nullable();
            $table->string('contact_person')->nullable();
            $table->string('email')->nullable();
            $table->string('phone', 20)->nullable();
            $table->text('address')->nullable();
            $table->string('city')->nullable();
            $table->string('state')->nullable();
            $table->string('state_code', 5)->nullable();
            $table->decimal('balance', 15, 2)->default(0.00);
            $table->timestamps();
        });

        // 5. Suppliers Table (purchasing supply profiles)
        Schema::create('suppliers', function (Blueprint $table) {
            $table->string('id')->primary(); // SUPP-001 format
            $table->string('company_name');
            $table->string('gstin', 15)->nullable();
            $table->string('contact_person')->nullable();
            $table->string('email')->nullable();
            $table->string('phone', 20)->nullable();
            $table->text('address')->nullable();
            $table->string('city')->nullable();
            $table->string('state')->nullable();
            $table->string('state_code', 5)->nullable();
            $table->decimal('balance', 15, 2)->default(0.00);
            $table->timestamps();
        });

        // 6. Quotations Table (sales desk quotes)
        Schema::create('quotations', function (Blueprint $table) {
            $table->string('id')->primary(); // QTN-2026-001 format
            $table->string('lead_id')->nullable();
            $table->string('customer_name');
            $table->string('customer_gstin', 15)->nullable();
            $table->date('date');
            $table->date('valid_until');
            $table->decimal('subtotal', 15, 2);
            $table->decimal('cgst', 15, 2)->default(0.00);
            $table->decimal('sgst', 15, 2)->default(0.00);
            $table->decimal('igst', 15, 2)->default(0.00);
            $table->decimal('transport', 15, 2)->default(0.00);
            $table->decimal('grand_total', 15, 2);
            $table->enum('status', ['Active', 'Invoiced', 'Expired'])->default('Active');
            $table->timestamps();
        });

        // 7. Quotation Items Table
        Schema::create('quotation_items', function (Blueprint $table) {
            $table->id();
            $table->string('quotation_id');
            $table->foreign('quotation_id')->references('id')->on('quotations')->onDelete('cascade');
            $table->foreignId('product_id')->constrained('products');
            $table->string('description');
            $table->string('hsn', 10);
            $table->decimal('gst_rate', 5, 2);
            $table->integer('box_qty');
            $table->integer('pieces_per_box');
            $table->integer('total_pieces'); // Auto-calculated: box_qty * pieces_per_box
            $table->decimal('rate', 15, 2);  // Rate per box
            $table->decimal('amount', 15, 2); // box_qty * rate
            $table->timestamps();
        });

        // 8. Invoices Table (GST Tax Invoices)
        Schema::create('invoices', function (Blueprint $table) {
            $table->string('id')->primary(); // INV-2026-001 format
            $table->string('quotation_id')->nullable();
            $table->string('customer_name');
            $table->string('customer_gstin', 15);
            $table->date('date');
            $table->text('billing_address');
            $table->string('state_code', 5);
            $table->decimal('subtotal', 15, 2);
            $table->decimal('cgst', 15, 2)->default(0.00);
            $table->decimal('sgst', 15, 2)->default(0.00);
            $table->decimal('igst', 15, 2)->default(0.00);
            $table->decimal('transport', 15, 2)->default(0.00);
            $table->decimal('grand_total', 15, 2);
            $table->enum('status', ['Unpaid', 'Partially Paid', 'Paid'])->default('Unpaid');
            $table->timestamps();
        });

        // 9. Invoice Items Table
        Schema::create('invoice_items', function (Blueprint $table) {
            $table->id();
            $table->string('invoice_id');
            $table->foreign('invoice_id')->references('id')->on('invoices')->onDelete('cascade');
            $table->foreignId('product_id')->constrained('products');
            $table->string('description');
            $table->string('hsn', 10);
            $table->decimal('gst_rate', 5, 2);
            $table->integer('box_qty');
            $table->integer('pieces_per_box');
            $table->integer('total_pieces');
            $table->decimal('rate', 15, 2);
            $table->decimal('amount', 15, 2);
            $table->timestamps();
        });

        // 10. Delivery Challans Table
        Schema::create('delivery_challans', function (Blueprint $table) {
            $table->string('id')->primary(); // DC-2026-001 format
            $table->string('invoice_id')->nullable();
            $table->foreign('invoice_id')->references('id')->on('invoices')->onDelete('set null');
            $table->string('customer_name');
            $table->date('date');
            $table->enum('status', ['Pending', 'Delivered'])->default('Delivered');
            $table->timestamps();
        });

        // 11. Delivery Challan Items
        Schema::create('delivery_challan_items', function (Blueprint $table) {
            $table->id();
            $table->string('delivery_challan_id');
            $table->foreign('delivery_challan_id')->references('id')->on('delivery_challans')->onDelete('cascade');
            $table->string('description');
            $table->integer('box_qty');
            $table->integer('total_pieces');
            $table->timestamps();
        });

        // 12. Payments Table
        Schema::create('payments', function (Blueprint $table) {
            $table->id();
            $table->string('invoice_id');
            $table->foreign('invoice_id')->references('id')->on('invoices')->onDelete('cascade');
            $table->date('date');
            $table->string('customer_name');
            $table->decimal('amount', 15, 2);
            $table->string('payment_mode'); // NEFT, RTGS, Cash, Cheque, UPI
            $table->string('transaction_id')->nullable();
            $table->timestamps();
        });

        // 13. Expenses Table
        Schema::create('expenses', function (Blueprint $table) {
            $table->id();
            $table->date('date');
            $table->string('category');
            $table->decimal('amount', 15, 2);
            $table->text('description')->nullable();
            $table->timestamps();
        });

        // 14. Audit Logs Table
        Schema::create('audit_logs', function (Blueprint $table) {
            $table->id();
            $table->timestamp('timestamp')->useCurrent();
            $table->string('user');
            $table->string('action');
            $table->text('details')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('audit_logs');
        Schema::dropIfExists('expenses');
        Schema::dropIfExists('payments');
        Schema::dropIfExists('delivery_challan_items');
        Schema::dropIfExists('delivery_challans');
        Schema::dropIfExists('invoice_items');
        Schema::dropIfExists('invoices');
        Schema::dropIfExists('quotation_items');
        Schema::dropIfExists('quotations');
        Schema::dropIfExists('suppliers');
        Schema::dropIfExists('customers');
        Schema::dropIfExists('leads');
        Schema::dropIfExists('products');
        Schema::dropIfExists('users');
    }
};
