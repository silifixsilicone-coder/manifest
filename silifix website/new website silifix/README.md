# Silifix Silicone Sealant ERP + CRM & Business Platform

An enterprise-grade, integrated ERP and CRM portal designed for manufacturing, wholesale distribution, and construction chemical supply lines. Built with a modern, glassmorphic React frontend and a Laravel 12 REST API backend.

---

## 📁 Project Architecture & Components

- **/frontend**: React SPA built with Vite and Tailwind CSS.
- **/backend**: Laravel 12 API framework utilizing MySQL schemas.

---

## 🌟 Key Features

### 1. Multi-Company Management Module
- **Multi-Tenant Operations**: Issue documents under different legal entities (e.g. *Silifix Chemicals India Pvt. Ltd.* or *Krishna Enterprises*).
- **Custom Branding & Settings**: Set custom company logos, bank coordinates, tax parameters, jurisdiction footer notes, and social handles.
- **Prefix Isolation**: Separate document numbering pools for Invoices, Challans, and Quotations per company (e.g. `SIL/2026/000125` vs `KE/2026/000045`).
- **Printing Switches**: Toggle logo visibility, banking details, UPI QR codes, authorized signatory stamps, and declarations.

### 2. CRM Leads Kanban & Telemetry Dashboard
- **CRM Pipeline**: Track inquiries through `New` $\rightarrow$ `Contacted` $\rightarrow$ `Follow-up` $\rightarrow$ `Quotation Sent` $\rightarrow$ `Won` $\rightarrow$ `Lost`.
- **Conversion Workflows**: Single-click conversion from Lead to Quotation to Tax Invoice with automatically synchronized stock levels.
- **Charts & Statistics**: Analytics widgets rendering revenue trends and lead ratios.

### 3. ERP Inventory Management
- **Box to Piece Conversion**: Automatic calculations of piece counts from boxes (e.g. $150 \text{ Boxes} \times 24 = 3600 \text{ Pieces}$).
- **Atomic Stock Deductions**: Stock balances drop automatically upon final invoice creation.
- **Low Stock Alarms**: Visual alerts for items falling below safety limits.

### 4. Billing & GST Tax Engine
- **Tax Math**: CGST + SGST (9% each) or IGST (18%) dynamically allocated based on customer State Code compared to the selected billing company.
- **Amount in Words**: Automatic conversion of decimal totals to English words.
- **Document Exporting**: Optimised print layout fitting exactly onto one portrait A4 sheet.

---

## 🚀 Installation & Local Execution

### 1. Frontend Client
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the Vite development server:
   ```bash
   npm run dev
   ```
4. Build the application for production:
   ```bash
   npm run build
   ```

### 2. Backend Server
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install Composer dependencies:
   ```bash
   composer install
   ```
3. Copy environment configurations and generate keys:
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```
4. Run database migrations:
   ```bash
   php artisan migrate
   ```

---

## ☁️ Vercel Deployment Configuration

The React SPA frontend is fully pre-configured for Vercel deployment without any additional build adjustments. 

### Build Settings:
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`
