import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getDb } from '../../services/mockDb';
import { Printer, ArrowLeft, Send, Mail } from 'lucide-react';

// Helper to convert number to words (Indian numbering system)
function numberToWords(num) {
  const a = ['', 'One ', 'Two ', 'Three ', 'Four ', 'Five ', 'Six ', 'Seven ', 'Eight ', 'Nine ', 'Ten ', 'Eleven ', 'Twelve ', 'Thirteen ', 'Fourteen ', 'Fifteen ', 'Sixteen ', 'Seventeen ', 'Eighteen ', 'Nineteen '];
  const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  
  const g = ['', 'Thousand', 'Lakh', 'Crore'];
  
  if (num === 0) return 'Zero';
  
  let val = Math.floor(num);
  let words = '';
  
  const helper = (n) => {
    let str = '';
    if (n > 99) {
      str += a[Math.floor(n / 100)] + 'Hundred ';
      n %= 100;
    }
    if (n > 19) {
      str += b[Math.floor(n / 10)] + ' ' + a[n % 10];
    } else if (n > 0) {
      str += a[n];
    }
    return str;
  };
  
  let i = 0;
  while (val > 0) {
    let divider = i === 0 ? 1000 : 100;
    let temp = val % divider;
    if (temp > 0) {
      let w = helper(temp);
      words = w + (g[i] ? g[i] + ' ' : '') + words;
    }
    val = Math.floor(val / divider);
    i++;
  }
  
  return words.trim() + ' Rupees Only';
}

function InvoiceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const db = getDb();
  
  const invoice = db.invoices.find(inv => inv.id === id);
  const company = invoice ? (db.companies.find(c => c.id === invoice.companyId) || db.companies[0]) : db.companies[0];

  if (!invoice) {
    return (
      <div className="text-center py-20">
        <p className="text-red-500 font-bold">Invoice Not Found!</p>
        <button onClick={() => navigate('/admin/sales')} className="mt-4 text-blue-600 underline">Back to Sales</button>
      </div>
    );
  }

  const handlePrint = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    window.print();
  };

  const handleWhatsApp = () => {
    alert(`[WhatsApp Notification sent to Customer]\n\nDear Client,\nYour GST Invoice ${invoice.id} for ₹${invoice.grandTotal.toLocaleString('en-IN')} has been generated. Download Link: https://silifix.co/inv/${invoice.id}`);
  };

  const handleEmail = () => {
    alert(`[Email Notification sent to Customer]\n\nSubject: GST Invoice ${invoice.id} - ${company.name}\n\nDear Client,\n\nPlease find attached the softcopy of your GST Invoice ${invoice.id} for the supply of Silicone Sealants.\n\nGrand Total: ₹${invoice.grandTotal.toLocaleString('en-IN')}\n\nRegards,\nAccounts Desk`);
  };

  const isIntrastate = invoice.stateCode === company.stateCode;

  return (
    <div className="space-y-6">
      
      {/* Action panel header */}
      <div className="flex justify-between items-center no-print">
        <button 
          onClick={() => navigate('/admin/sales')} 
          className="inline-flex items-center text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-white"
        >
          <ArrowLeft size={14} className="mr-1" /> Back to Sales Desk
        </button>

        <div className="flex space-x-2">
          <button 
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center px-4 py-2 text-xs font-bold rounded-lg text-white bg-blue-600 hover:bg-blue-700 shadow"
          >
            <Printer size={14} className="mr-1.5" /> Print / Save PDF
          </button>
          <button 
            onClick={handleWhatsApp}
            className="inline-flex items-center px-4 py-2 text-xs font-bold rounded-lg text-emerald-700 dark:text-emerald-450 border border-emerald-500/30 hover:bg-emerald-500/5"
          >
            <Send size={14} className="mr-1.5" /> WhatsApp Share
          </button>
          <button 
            onClick={handleEmail}
            className="inline-flex items-center px-4 py-2 text-xs font-bold rounded-lg text-slate-600 dark:text-slate-350 border border-slate-350 dark:border-slate-700 hover:bg-slate-500/5"
          >
            <Mail size={14} className="mr-1.5" /> Email softcopy
          </button>
        </div>
      </div>

      {/* Tax Invoice Core Document */}
      <div className="invoice-container bg-white text-black p-8 print:p-4 border border-slate-300 rounded-2xl shadow-xl max-w-4xl mx-auto print-shadow-none text-left leading-relaxed text-xs">
        
        {/* Document Title header */}
        <div className="text-center font-bold text-lg print:text-base border-b border-black pb-2 print:pb-1 mb-4 print:mb-2 tracking-wider uppercase">
          Tax Invoice
        </div>

        {/* Company and Invoice particulars split */}
        <div className="grid grid-cols-2 border border-black divide-x divide-black mb-4 print:mb-2">
          
          {/* Company Details (Seller) */}
          <div className="p-3 print:p-2 space-y-1 print:space-y-0.5">
            <div className="flex items-center space-x-2">
              {company.showLogo && (
                <div className="h-6 w-6 rounded bg-blue-600 flex items-center justify-center text-white font-extrabold text-xs print:bg-blue-600 print:text-white">
                  {company.logo || 'S'}
                </div>
              )}
              <h3 className="font-extrabold text-sm tracking-tight text-blue-900 uppercase">{company.name}</h3>
            </div>
            <p className="text-[10px] text-slate-700 leading-tight">
              {company.addressLine1}, {company.addressLine2}<br />
              {company.city}, {company.state}, {company.country} - {company.pinCode}
            </p>
            <div className="pt-2 print:pt-1 text-[10px] text-slate-700 space-y-0.5">
              <p><strong>GSTIN:</strong> {company.gstin} ({company.state})</p>
              <p><strong>Email:</strong> {company.email}</p>
              <p><strong>Phone:</strong> {company.mobile}</p>
            </div>
          </div>

          {/* Invoice Particulars */}
          <div className="p-3 print:p-2 grid grid-cols-2 divide-x divide-black divide-y divide-black">
            <div className="p-1 print:py-0.5 pb-2">
              <span className="text-[9px] text-slate-500 uppercase block font-semibold">Invoice Number</span>
              <span className="font-bold text-xs">{invoice.id}</span>
            </div>
            <div className="p-1 print:py-0.5 pl-2 pb-2">
              <span className="text-[9px] text-slate-500 uppercase block font-semibold">Dated</span>
              <span className="font-bold">{invoice.date}</span>
            </div>
            <div className="p-1 print:py-0.5 pt-2 col-span-2">
              <span className="text-[9px] text-slate-500 uppercase block font-semibold">Transport Mode</span>
              <span className="font-semibold text-slate-700">Road Cargo / SafeExpress</span>
            </div>
          </div>

        </div>

        {/* Consignee Billing Particulars */}
        <div className="border border-black p-3 print:p-2 mb-4 print:mb-2">
          <span className="text-[9px] text-slate-500 uppercase block font-semibold mb-1">Details of Receiver (Billed To)</span>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="font-extrabold text-sm">{invoice.customerName}</p>
              <p className="text-slate-700 text-[10px] mt-0.5">{invoice.billingAddress}</p>
            </div>
            <div className="text-[10px] space-y-0.5">
              <p><strong>GSTIN:</strong> {invoice.customerGstin}</p>
              <p><strong>State Code:</strong> {invoice.stateCode} ({isIntrastate ? company.state : 'Interstate Billing'})</p>
              <p><strong>Place of Supply:</strong> {isIntrastate ? company.state : 'Outstation'}</p>
            </div>
          </div>
        </div>

        {/* Main Items Table */}
        <div className="border border-black mb-4 print:mb-2">
          <table className="w-full text-left text-[11px] border-collapse">
            <thead>
              <tr className="bg-slate-100 border-b border-black text-[9px] uppercase font-bold tracking-wider text-slate-700">
                <th className="p-2 print:py-1 print:px-1.5 border-r border-black w-8 text-center">#</th>
                <th className="p-2 print:py-1 print:px-1.5 border-r border-black">Description of Goods</th>
                <th className="p-2 print:py-1 print:px-1.5 border-r border-black text-center w-16">HSN</th>
                <th className="p-2 print:py-1 print:px-1.5 border-r border-black text-center w-12">GST %</th>
                <th className="p-2 print:py-1 print:px-1.5 border-r border-black text-right w-16">Box Qty</th>
                <th className="p-2 print:py-1 print:px-1.5 border-r border-black text-center w-20">Pcs / Box</th>
                <th className="p-2 print:py-1 print:px-1.5 border-r border-black text-right w-20">Total Pcs</th>
                <th className="p-2 print:py-1 print:px-1.5 border-r border-black text-right w-24">Rate / Box</th>
                <th className="p-2 print:py-1 print:px-1.5 text-right w-28">Amount (₹)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/30 font-semibold">
              {invoice.items.map((item, idx) => (
                <tr key={idx} className="align-top">
                  <td className="p-2 print:py-0.5 print:px-1.5 border-r border-black text-center">{idx + 1}</td>
                  <td className="p-2 print:py-0.5 print:px-1.5 border-r border-black font-bold">{item.description}</td>
                  <td className="p-2 print:py-0.5 print:px-1.5 border-r border-black text-center font-mono">{item.hsn}</td>
                  <td className="p-2 print:py-0.5 print:px-1.5 border-r border-black text-center">{item.gstRate}%</td>
                  <td className="p-2 print:py-0.5 print:px-1.5 border-r border-black text-right font-bold">{item.boxQty} Box</td>
                  <td className="p-2 print:py-0.5 print:px-1.5 border-r border-black text-center">{item.piecesPerBox}</td>
                  <td className="p-2 print:py-0.5 print:px-1.5 border-r border-black text-right font-mono">{item.totalPieces} Nos</td>
                  <td className="p-2 print:py-0.5 print:px-1.5 border-r border-black text-right">₹{item.rate.toLocaleString('en-IN')}.00</td>
                  <td className="p-2 print:py-0.5 print:px-1.5 text-right font-mono font-bold">₹{item.amount.toLocaleString('en-IN')}.00</td>
                </tr>
              ))}
              
              {/* Spacer row to push values down */}
              <tr className="h-12 print:h-2"><td colSpan="9"></td></tr>

              {/* Subtotal row */}
              <tr className="border-t border-black bg-slate-50 font-bold">
                <td colSpan="4" className="p-2 print:py-1 print:px-1.5 text-right uppercase text-[9px]">Total Items Subtotal</td>
                <td className="p-2 print:py-1 print:px-1.5 border-l border-r border-black text-right">
                  {invoice.items.reduce((acc, c) => acc + c.boxQty, 0)} Box
                </td>
                <td className="p-2 print:py-1 print:px-1.5 border-r border-black"></td>
                <td className="p-2 print:py-1 print:px-1.5 border-r border-black text-right">
                  {invoice.items.reduce((acc, c) => acc + c.totalPieces, 0)} Nos
                </td>
                <td className="p-2 print:py-1 print:px-1.5 border-r border-black"></td>
                <td className="p-2 print:py-1 print:px-1.5 text-right font-mono">₹{invoice.subtotal.toLocaleString('en-IN')}.00</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Math Calculation split (GST and Freight totals) */}
        <div className="grid grid-cols-5 border border-black divide-x divide-black mb-4 print:mb-2">
          
          {/* Amount in words */}
          <div className="p-3 print:p-2 col-span-3 space-y-1 print:space-y-0.5">
            <span className="text-[8px] text-slate-500 uppercase block font-semibold">Total Amount in Words</span>
            <p className="font-bold text-blue-900 leading-tight capitalize">{numberToWords(invoice.grandTotal)}</p>
          </div>

          {/* Tax summary breakdown */}
          <div className="p-3 print:p-2 col-span-2 text-right space-y-1 print:space-y-0.5 font-semibold">
            <div className="flex justify-between border-b pb-0.5 border-slate-200">
              <span className="text-[10px] text-slate-500">Taxable Value</span>
              <span className="font-mono">₹{invoice.subtotal.toLocaleString('en-IN')}.00</span>
            </div>
            
            {isIntrastate ? (
              <>
                <div className="flex justify-between border-b pb-0.5 border-slate-200">
                  <span className="text-[10px] text-slate-500">Central Tax (CGST 9%)</span>
                  <span className="font-mono">₹{invoice.cgst.toLocaleString('en-IN')}.00</span>
                </div>
                <div className="flex justify-between border-b pb-0.5 border-slate-200">
                  <span className="text-[10px] text-slate-500">State Tax (SGST 9%)</span>
                  <span className="font-mono">₹{invoice.sgst.toLocaleString('en-IN')}.00</span>
                </div>
              </>
            ) : (
              <div className="flex justify-between border-b pb-0.5 border-slate-200">
                <span className="text-[10px] text-slate-500">Integrated Tax (IGST 18%)</span>
                <span className="font-mono">₹{invoice.igst.toLocaleString('en-IN')}.00</span>
              </div>
            )}

            <div className="flex justify-between border-b pb-0.5 border-slate-200">
              <span className="text-[10px] text-slate-500">Freight & Delivery</span>
              <span className="font-mono">₹{invoice.transport.toLocaleString('en-IN')}.00</span>
            </div>

            <div className="flex justify-between pt-1 font-bold text-sm text-black">
              <span>Grand Total</span>
              <span className="font-mono text-blue-900">₹{invoice.grandTotal.toLocaleString('en-IN')}.00</span>
            </div>
          </div>

        </div>

        {/* Bank details and declaration */}
        <div className="grid grid-cols-2 border border-black divide-x divide-black mb-6 print:mb-2">
          
          {/* Bank coordinates */}
          <div className="p-3 print:p-2 text-[10px] space-y-1 print:space-y-0.5">
            {company.showBank && (
              <>
                <span className="text-[8px] text-slate-500 uppercase block font-semibold">Our Banking Particulars</span>
                <p><strong>Bank:</strong> {company.bankName}</p>
                <p className="font-mono"><strong>A/C No:</strong> {company.bankAccount}</p>
                <p className="font-mono"><strong>IFSC Code:</strong> {company.bankIfsc}</p>
                <p><strong>Branch:</strong> {company.bankBranch}</p>
                {company.upiId && company.showQr && <p className="text-[8px] text-slate-400"><strong>UPI ID:</strong> {company.upiId}</p>}
              </>
            )}
          </div>

          {/* Legal Declarations */}
          <div className="p-3 print:p-2 text-[9px] text-slate-650 space-y-1.5 print:space-y-0.5 flex flex-col justify-between">
            {company.showDeclaration && (
              <div>
                <span className="text-[8px] text-slate-500 uppercase block font-semibold font-bold">Terms & Declaration</span>
                <p className="italic">{company.declaration}</p>
              </div>
            )}
            {company.showTerms && (
              <p className="font-semibold text-slate-700 italic">{company.terms}</p>
            )}
            <p className="font-bold text-[8px] uppercase tracking-wide">Subject to {company.city} Jurisdiction.</p>
          </div>

        </div>

        {/* Signature Box columns */}
        <div className="grid grid-cols-4 border border-black divide-x divide-black text-[10px] text-center font-bold">
          <div className="p-4 print:py-2 print:pt-6 pt-16 border-t border-black">
            <span>Prepared By</span>
          </div>
          <div className="p-4 print:py-2 print:pt-6 pt-16 border-t border-black">
            <span>Checked / Verified By</span>
          </div>
          <div className="p-4 print:py-2 print:pt-6 pt-16 border-t border-black relative">
            {company.showSignature && (
              <>
                <span className="absolute top-1.5 left-2 text-[8px] text-slate-400 font-normal uppercase">Authorized Signatory</span>
                <div className="h-6 print:h-4 w-16 mx-auto border-b border-dotted border-black/35 mb-2 print:mb-1"></div>
              </>
            )}
            <span>For {company.name}</span>
          </div>
          <div className="p-4 print:py-2 print:pt-6 pt-16 border-t border-black">
            <span>Customer Signature</span>
          </div>
        </div>

      </div>

    </div>
  );
}

export default InvoiceDetail;
