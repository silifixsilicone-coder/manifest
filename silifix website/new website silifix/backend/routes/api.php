<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\LeadController;
use App\Http\Controllers\InventoryController;
use App\Http\Controllers\InvoiceController;
use App\Http\Controllers\ReportController;

/*
|--------------------------------------------------------------------------
| API Routes - Laravel 12 REST API
|--------------------------------------------------------------------------
*/

Route::prefix('v1')->group(function () {
    
    // Public Web Form Submissions
    Route::post('/inquiry', [LeadController::class, 'storePublicInquiry']);
    Route::post('/request-quote', [LeadController::class, 'storePublicQuote']);

    // Authentication Routes
    Route::post('/auth/login', [AuthController::class, 'login']);
    Route::post('/auth/register', [AuthController::class, 'register']); // Admin only in production

    // Protected ERP / CRM Routes
    Route::middleware('auth:sanctum')->group(function () {
        
        // Current User Profile
        Route::get('/auth/me', [AuthController::class, 'me']);
        Route::post('/auth/logout', [AuthController::class, 'logout']);

        // Lead Management (CRM)
        Route::apiResource('/leads', LeadController::class);
        Route::patch('/leads/{lead}/status', [LeadController::class, 'updateStatus']);
        Route::post('/leads/{lead}/convert-quotation', [LeadController::class, 'convertToQuotation']);

        // Product & Inventory (ERP)
        Route::apiResource('/products', InventoryController::class);
        Route::post('/products/{product}/adjust-stock', [InventoryController::class, 'adjustStock']);
        Route::get('/inventory/low-stock-alerts', [InventoryController::class, 'getLowStockAlerts']);

        // Billing & Document Mappings
        Route::get('/quotations', [InvoiceController::class, 'listQuotations']);
        Route::post('/quotations/{quotation}/convert-invoice', [InvoiceController::class, 'convertQuotationToInvoice']);
        Route::apiResource('/invoices', InvoiceController::class);
        Route::get('/invoices/{invoice}/pdf', [InvoiceController::class, 'downloadPDF']);
        Route::get('/delivery-challans', [InvoiceController::class, 'listChallans']);

        // Payments & Ledger Details
        Route::post('/payments', [InvoiceController::class, 'storePayment']);
        Route::get('/payments/invoice/{invoice}', [InvoiceController::class, 'getInvoicePayments']);

        // Accounting Reports
        Route::get('/reports/dashboard-widgets', [ReportController::class, 'getDashboardWidgets']);
        Route::get('/reports/sales-gst', [ReportController::class, 'getSalesGstReport']);
        Route::get('/reports/stock-audit', [ReportController::class, 'getStockAuditReport']);
        Route::get('/reports/profit-loss', [ReportController::class, 'getProfitLossStatement']);

        // Security & Audit Logs
        Route::get('/audit-logs', [AuthController::class, 'getAuditLogs']);

        // Multi Company Management Settings (Super Admin access check inside controller)
        Route::apiResource('/companies', \App\Http\Controllers\CompanyController::class);
        Route::patch('/companies/{company}/toggle-status', [\App\Http\Controllers\CompanyController::class, 'toggleStatus']);
        Route::post('/companies/{company}/set-default', [\App\Http\Controllers\CompanyController::class, 'setDefault']);

    });
});
