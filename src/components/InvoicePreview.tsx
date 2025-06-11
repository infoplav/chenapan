
import { format } from "date-fns";

interface CompanyData {
  logo: string;
  hqCompanyName: string;
  hqCeoName: string;
  subsidiaryName: string;
  generalManagerName: string;
  ceoSignature: string;
  brandColor: string;
  invoiceLogo?: string;
  lawFirmLogo?: string;
  lawFirmColor?: string;
}

interface InvoiceItem {
  description: string;
  subdescription?: string;
  refNumber?: string;
  quantity: number;
  price: number;
  total: number;
}

interface InvoiceData {
  invoiceNumber: string;
  items: InvoiceItem[];
  subtotal: number;
  tax: number;
  total: number;
  notes: string;
}

interface InvoicePreviewProps {
  companyData: CompanyData;
  invoiceData: InvoiceData;
}

export const InvoicePreview = ({ companyData, invoiceData }: InvoicePreviewProps) => {
  const currentDate = format(new Date(), 'MMMM dd, yyyy');
  const dueDate = format(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), 'MMMM dd, yyyy');

  return (
    <div className="bg-white w-full max-w-none mx-auto min-h-[297mm] p-8" id="invoice-preview" style={{ width: '210mm' }}>
      {/* Header with Invoice Logo */}
      <div className="text-right mb-8">
        {companyData.invoiceLogo ? (
          <div className="flex justify-end mb-4">
            <img src={companyData.invoiceLogo} alt="Invoice Logo" className="h-16 object-contain" />
          </div>
        ) : (
          <h1 className="text-4xl font-light text-red-700 mb-3">Vanguard</h1>
        )}
        <div 
          className="w-16 h-0.5 ml-auto mb-6"
          style={{ backgroundColor: companyData.lawFirmColor || '#dc2626' }}
        ></div>
      </div>

      {/* Invoice Title and Number */}
      <div className="flex justify-between items-start mb-10">
        <div>
          <h2 className="text-2xl font-light text-gray-800 mb-2">INVOICE</h2>
          <p className="text-base text-gray-600">#{invoiceData.invoiceNumber}</p>
        </div>
        <div className="text-right text-sm text-gray-600">
          <p className="mb-1">Date: {currentDate}</p>
          <p>Due: {dueDate}</p>
        </div>
      </div>

      {/* Company Details */}
      <div className="grid grid-cols-2 gap-16 mb-10">
        <div>
          <h3 className="text-sm font-semibold text-gray-800 mb-3 uppercase tracking-wide">From</h3>
          <div className="text-sm text-gray-700 space-y-1">
            <p className="font-medium text-base">Vanguard</p>
            <p>100 Vanguard Blvd</p>
            <p>Malvern, PA 19355</p>
            <p>United States</p>
          </div>
        </div>
        
        <div>
          <h3 className="text-sm font-semibold text-gray-800 mb-3 uppercase tracking-wide">Bill To</h3>
          <div className="text-sm text-gray-700 space-y-1">
            <p className="font-medium text-base">{companyData.subsidiaryName}</p>
            <p>{companyData.generalManagerName}</p>
            <p>General Manager</p>
          </div>
        </div>
      </div>

      {/* Items Table */}
      <div className="mb-8">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 text-sm font-semibold text-gray-800 uppercase tracking-wide">Description</th>
              <th className="text-center py-3 text-sm font-semibold text-gray-800 uppercase tracking-wide w-20">Qty</th>
              <th className="text-right py-3 text-sm font-semibold text-gray-800 uppercase tracking-wide w-24">Rate</th>
              <th className="text-right py-3 text-sm font-semibold text-gray-800 uppercase tracking-wide w-28">Amount</th>
            </tr>
          </thead>
          <tbody>
            {invoiceData.items.map((item, index) => (
              <tr key={index} className="border-b border-gray-50">
                <td className="py-4 text-gray-700">
                  <div>
                    <div className="font-medium text-sm">{item.description}</div>
                    {item.subdescription && (
                      <div className="text-sm text-gray-500 mt-1">{item.subdescription}</div>
                    )}
                    {item.refNumber && (
                      <div className="text-sm text-gray-400 mt-1">Ref: {item.refNumber}</div>
                    )}
                  </div>
                </td>
                <td className="py-4 text-center text-sm text-gray-700">{item.quantity}</td>
                <td className="py-4 text-right text-sm text-gray-700">${item.price.toFixed(2)}</td>
                <td className="py-4 text-right font-medium text-sm text-gray-800">${item.total.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Totals */}
      <div className="flex justify-end mb-10">
        <div className="w-56">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between py-1">
              <span className="text-gray-600">Subtotal</span>
              <span className="text-gray-800">${invoiceData.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-gray-600">Tax (10%)</span>
              <span className="text-gray-800">${invoiceData.tax.toFixed(2)}</span>
            </div>
            <div className="border-t border-gray-200 pt-2">
              <div className="flex justify-between py-1">
                <span className="font-semibold text-gray-800">Total</span>
                <span className="font-semibold text-base text-gray-800">${invoiceData.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Notes */}
      {invoiceData.notes && (
        <div className="mb-8">
          <h3 className="text-sm font-semibold text-gray-800 mb-2 uppercase tracking-wide">Notes</h3>
          <p className="text-sm text-gray-700 leading-relaxed">{invoiceData.notes}</p>
        </div>
      )}

      {/* Payment Terms */}
      <div className="border-t border-gray-200 pt-6 mb-8">
        <h3 className="text-sm font-semibold text-gray-800 mb-3 uppercase tracking-wide">Payment Information</h3>
        <div className="text-sm text-gray-700 space-y-1">
          <p><span className="font-medium">Payment Terms:</span> Net 30 days</p>
          <p><span className="font-medium">Wire Transfer:</span> Available upon request</p>
          <p><span className="font-medium">Reference:</span> {invoiceData.invoiceNumber}</p>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-auto pt-8">
        <div 
          className="w-full h-px mb-4"
          style={{ backgroundColor: companyData.brandColor }}
        ></div>
        <div className="text-center">
          <p className="text-sm text-gray-600 mb-2">Thank you for your business</p>
          <p className="text-xs text-gray-500">Generated by {companyData.hqCompanyName}</p>
        </div>
      </div>
    </div>
  );
};
