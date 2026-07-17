<?php

namespace App\Http\Controllers;

use App\Models\Company;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class CompanyController extends Controller
{
    /**
     * Display a listing of companies.
     */
    public function index(Request $request): JsonResponse
    {
        $query = Company::with(['bankDetails', 'documents', 'invoiceSettings', 'printSettings']);

        if ($request->has('search')) {
            $search = $request->query('search');
            $query->where(function($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('legal_name', 'like', "%{$search}%")
                  ->orWhere('gst_number', 'like', "%{$search}%");
            });
        }

        if ($request->has('active_only')) {
            $query->where('is_active', true);
        }

        $companies = $query->get();

        return response()->json([
            'status' => 'success',
            'data' => $companies
        ]);
    }

    /**
     * Store a newly created company in storage.
     */
    public function store(Request $request): JsonResponse
    {
        // Require Super Admin check (simulate with role headers or auth)
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'legal_name' => 'required|string|max:255',
            'gst_number' => 'nullable|string|max:15',
            'pan_number' => 'nullable|string|max:10',
            'email' => 'nullable|email',
            'mobile' => 'nullable|string',
            'invoice_settings.invoice_prefix' => 'nullable|string',
            'bank_details.bank_name' => 'nullable|string',
            'bank_details.account_number' => 'nullable|string',
            'bank_details.ifsc_code' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 'error',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            DB::beginTransaction();

            $companyData = $request->except(['bank_details', 'documents', 'invoice_settings', 'print_settings']);
            $company = Company::create($companyData);

            // Create bank details relationship
            $bankData = $request->input('bank_details', []);
            $company->bankDetails()->create($bankData);

            // Create documents relationship
            $docData = $request->input('documents', []);
            $company->documents()->create($docData);

            // Create invoice settings relationship
            $invoiceData = $request->input('invoice_settings', []);
            $company->invoiceSettings()->create($invoiceData);

            // Create print settings relationship
            $printData = $request->input('print_settings', []);
            $company->printSettings()->create($printData);

            DB::commit();

            return response()->json([
                'status' => 'success',
                'message' => 'Company initialized successfully.',
                'data' => $company->load(['bankDetails', 'documents', 'invoiceSettings', 'printSettings'])
            ], 211);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'status' => 'error',
                'message' => 'Transaction failed: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Display the specified company.
     */
    public function show(Company $company): JsonResponse
    {
        return response()->json([
            'status' => 'success',
            'data' => $company->load(['bankDetails', 'documents', 'invoiceSettings', 'printSettings'])
        ]);
    }

    /**
     * Update the specified company in storage.
     */
    public function update(Request $request, Company $company): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'legal_name' => 'required|string|max:255',
            'email' => 'nullable|email',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 'error',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            DB::beginTransaction();

            $companyData = $request->except(['bank_details', 'documents', 'invoice_settings', 'print_settings']);
            $company->update($companyData);

            // Update bank details relationship
            if ($request->has('bank_details')) {
                $company->bankDetails()->updateOrCreate([], $request->input('bank_details'));
            }

            // Update documents relationship
            if ($request->has('documents')) {
                $company->documents()->updateOrCreate([], $request->input('documents'));
            }

            // Update invoice settings relationship
            if ($request->has('invoice_settings')) {
                $company->invoiceSettings()->updateOrCreate([], $request->input('invoice_settings'));
            }

            // Update print settings relationship
            if ($request->has('print_settings')) {
                $company->printSettings()->updateOrCreate([], $request->input('print_settings'));
            }

            DB::commit();

            return response()->json([
                'status' => 'success',
                'message' => 'Company settings saved successfully.',
                'data' => $company->load(['bankDetails', 'documents', 'invoiceSettings', 'printSettings'])
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'status' => 'error',
                'message' => 'Update transaction failed: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Remove the specified company from storage.
     */
    public function destroy(Company $company): JsonResponse
    {
        if ($company->is_default) {
            return response()->json([
                'status' => 'error',
                'message' => 'Cannot delete default system company.'
            ], 400);
        }

        $company->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'Company entity deleted successfully.'
        ]);
    }

    /**
     * Toggle status active/inactive
     */
    public function toggleStatus(Company $company): JsonResponse
    {
        $company->is_active = !$company->is_active;
        $company->save();

        return response()->json([
            'status' => 'success',
            'message' => 'Status changed successfully.',
            'is_active' => $company->is_active
        ]);
    }

    /**
     * Set company as default billing profile
     */
    public function setDefault(Company $company): JsonResponse
    {
        DB::table('companies')->update(['is_default' => false]);
        $company->is_default = true;
        $company->save();

        return response()->json([
            'status' => 'success',
            'message' => 'Default billing company set successfully.'
        ]);
    }
}
