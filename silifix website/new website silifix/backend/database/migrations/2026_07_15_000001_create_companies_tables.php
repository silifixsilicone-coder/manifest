<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations for the Multi-Company modules.
     */
    public function up(): void
    {
        // 1. Companies Table
        Schema::create('companies', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('legal_name');
            $table->string('business_type')->nullable();
            $table->string('owner_name')->nullable();
            $table->string('contact_person')->nullable();
            $table->string('mobile', 20)->nullable();
            $table->string('alt_mobile', 20)->nullable();
            $table->string('email')->nullable();
            $table->string('website')->nullable();
            
            // Address Group
            $table->string('address_line1')->nullable();
            $table->string('address_line2')->nullable();
            $table->string('city')->nullable();
            $table->string('district')->nullable();
            $table->string('state')->nullable();
            $table->string('country')->nullable();
            $table->string('pin_code', 10)->nullable();

            // Taxes
            $table->string('gst_number', 15)->nullable();
            $table->string('pan_number', 10)->nullable();
            $table->string('cin_number')->nullable();
            $table->string('msme_number')->nullable();
            $table->string('iec_number')->nullable();

            // Status
            $table->boolean('is_active')->default(true);
            $table->boolean('is_default')->default(false);
            $table->timestamps();
        });

        // 2. Company Bank Details
        Schema::create('company_bank_details', function (Blueprint $table) {
            $table->id();
            $table->foreignId('company_id')->constrained('companies')->onDelete('cascade');
            $table->string('bank_name');
            $table->string('account_holder_name');
            $table->string('account_number');
            $table->string('ifsc_code');
            $table->string('branch')->nullable();
            $table->string('swift_code')->nullable();
            $table->string('upi_id')->nullable();
            $table->string('qr_code_path')->nullable();
            $table->timestamps();
        });

        // 3. Company Documents Branding
        Schema::create('company_documents', function (Blueprint $table) {
            $table->id();
            $table->foreignId('company_id')->constrained('companies')->onDelete('cascade');
            $table->string('logo_path')->nullable();
            $table->string('seal_path')->nullable();
            $table->string('signature_path')->nullable();
            $table->string('letterhead_bg_path')->nullable();
            $table->string('favicon_path')->nullable();
            $table->timestamps();
        });

        // 4. Company Invoice Settings
        Schema::create('company_invoice_settings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('company_id')->constrained('companies')->onDelete('cascade');
            $table->string('invoice_prefix')->default('INV/2026/');
            $table->string('challan_prefix')->default('DC/');
            $table->string('quotation_prefix')->default('QTN/');
            $table->string('purchase_prefix')->default('PO/');
            $table->string('credit_note_prefix')->default('CN/');
            $table->string('debit_note_prefix')->default('DN/');
            $table->integer('start_number')->default(1);
            $table->string('financial_year_format')->default('YYYY-YY');
            $table->timestamps();
        });

        // 5. Company Print Settings
        Schema::create('company_print_settings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('company_id')->constrained('companies')->onDelete('cascade');
            $table->boolean('show_logo')->default(true);
            $table->boolean('show_bank_details')->default(true);
            $table->boolean('show_qr_code')->default(true);
            $table->boolean('show_signature')->default(true);
            $table->boolean('show_seal')->default(true);
            $table->boolean('show_terms')->default(true);
            $table->boolean('show_declaration')->default(true);
            $table->text('terms_conditions')->nullable();
            $table->text('declaration')->nullable();
            $table->string('footer_note')->nullable();
            
            // Social Links
            $table->string('facebook')->nullable();
            $table->string('instagram')->nullable();
            $table->string('linkedin')->nullable();
            $table->string('youtube')->nullable();
            $table->timestamps();
        });

        // 6. Alter Existing Tables to include company_id (multi-tenant relational setup)
        Schema::table('products', function (Blueprint $table) {
            $table->foreignId('company_id')->after('id')->nullable()->constrained('companies')->onDelete('set null');
        });
        Schema::table('leads', function (Blueprint $table) {
            $table->foreignId('company_id')->after('id')->nullable()->constrained('companies')->onDelete('set null');
        });
        Schema::table('customers', function (Blueprint $table) {
            $table->foreignId('company_id')->after('id')->nullable()->constrained('companies')->onDelete('set null');
        });
        Schema::table('suppliers', function (Blueprint $table) {
            $table->foreignId('company_id')->after('id')->nullable()->constrained('companies')->onDelete('set null');
        });
        Schema::table('quotations', function (Blueprint $table) {
            $table->foreignId('company_id')->after('id')->nullable()->constrained('companies')->onDelete('set null');
        });
        Schema::table('invoices', function (Blueprint $table) {
            $table->foreignId('company_id')->after('id')->nullable()->constrained('companies')->onDelete('set null');
        });
        Schema::table('delivery_challans', function (Blueprint $table) {
            $table->foreignId('company_id')->after('id')->nullable()->constrained('companies')->onDelete('set null');
        });
        Schema::table('payments', function (Blueprint $table) {
            $table->foreignId('company_id')->after('id')->nullable()->constrained('companies')->onDelete('set null');
        });
        Schema::table('expenses', function (Blueprint $table) {
            $table->foreignId('company_id')->after('id')->nullable()->constrained('companies')->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('expenses', function (Blueprint $table) { $table->dropConstrainedForeignId('company_id'); });
        Schema::table('payments', function (Blueprint $table) { $table->dropConstrainedForeignId('company_id'); });
        Schema::table('delivery_challans', function (Blueprint $table) { $table->dropConstrainedForeignId('company_id'); });
        Schema::table('invoices', function (Blueprint $table) { $table->dropConstrainedForeignId('company_id'); });
        Schema::table('quotations', function (Blueprint $table) { $table->dropConstrainedForeignId('company_id'); });
        Schema::table('suppliers', function (Blueprint $table) { $table->dropConstrainedForeignId('company_id'); });
        Schema::table('customers', function (Blueprint $table) { $table->dropConstrainedForeignId('company_id'); });
        Schema::table('leads', function (Blueprint $table) { $table->dropConstrainedForeignId('company_id'); });
        Schema::table('products', function (Blueprint $table) { $table->dropConstrainedForeignId('company_id'); });

        Schema::dropIfExists('company_print_settings');
        Schema::dropIfExists('company_invoice_settings');
        Schema::dropIfExists('company_documents');
        Schema::dropIfExists('company_bank_details');
        Schema::dropIfExists('companies');
    }
};
