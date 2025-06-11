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
    <div className="bg-white w-full max-w-none mx-auto min-h-[297mm]" id="invoice-preview" style={{ width: '210mm' }}>
      {/* Header with Invoice Logo */}
      <div className="text-right mb-6">
        {companyData.invoiceLogo ? (
          <div className="flex justify-end mb-3">
            <img src={companyData.invoiceLogo} alt="Invoice Logo" className="h-12 object-contain" />
          </div>
        ) : (
          <h1 className="text-3xl font-light text-red-700 mb-2">Vanguard</h1>
        )}
        <div 
          className="w-12 h-0.5 ml-auto mb-4"
          style={{ backgroundColor: companyData.lawFirmColor || '#dc2626' }}
        ></div>
      </div>

      {/* Invoice Title and Number */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h2 className="text-xl font-light text-gray-800 mb-1">INVOICE</h2>
          <p className="text-sm text-gray-600">#{invoiceData.invoiceNumber}</p>
        </div>
        <div className="text-right text-xs text-gray-600">
          <p>Date: {currentDate}</p>
          <p>Due: {dueDate}</p>
        </div>
      </div>

      {/* Company Details */}
      <div className="grid grid-cols-2 gap-12 mb-8">
        <div>
          <h3 className="text-xs font-semibold text-gray-800 mb-2 uppercase tracking-wide">From</h3>
          <div className="text-xs text-gray-700 space-y-0.5">
            <p className="font-medium text-sm">Vanguard</p>
            <p>100 Vanguard Blvd</p>
            <p>Malvern, PA 19355</p>
            <p>United States</p>
          </div>
        </div>
        
        <div>
          <h3 className="text-xs font-semibold text-gray-800 mb-2 uppercase tracking-wide">Bill To</h3>
          <div className="text-xs text-gray-700 space-y-0.5">
            <p className="font-medium text-sm">{companyData.subsidiaryName}</p>
            <p>{companyData.generalManagerName}</p>
            <p>General Manager</p>
          </div>
        </div>
      </div>

      {/* Items Table */}
      <div className="mb-6">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 text-xs font-semibold text-gray-800 uppercase tracking-wide">Description</th>
              <th className="text-center py-2 text-xs font-semibold text-gray-800 uppercase tracking-wide w-16">Qty</th>
              <th className="text-right py-2 text-xs font-semibold text-gray-800 uppercase tracking-wide w-20">Rate</th>
              <th className="text-right py-2 text-xs font-semibold text-gray-800 uppercase tracking-wide w-24">Amount</th>
            </tr>
          </thead>
          <tbody>
            {invoiceData.items.map((item, index) => (
              <tr key={index} className="border-b border-gray-50">
                <td className="py-3 text-gray-700">
                  <div>
                    <div className="font-medium text-xs">{item.description}</div>
                    {item.subdescription && (
                      <div className="text-xs text-gray-500 mt-0.5">{item.subdescription}</div>
                    )}
                    {item.refNumber && (
                      <div className="text-xs text-gray-400 mt-0.5">Ref: {item.refNumber}</div>
                    )}
                  </div>
                </td>
                <td className="py-3 text-center text-xs text-gray-700">{item.quantity}</td>
                <td className="py-3 text-right text-xs text-gray-700">${item.price.toFixed(2)}</td>
                <td className="py-3 text-right font-medium text-xs text-gray-800">${item.total.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Totals */}
      <div className="flex justify-end mb-8">
        <div className="w-48">
          <div className="space-y-1 text-xs">
            <div className="flex justify-between py-0.5">
              <span className="text-gray-600">Subtotal</span>
              <span className="text-gray-800">${invoiceData.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between py-0.5">
              <span className="text-gray-600">Tax (10%)</span>
              <span className="text-gray-800">${invoiceData.tax.toFixed(2)}</span>
            </div>
            <div className="border-t border-gray-200 pt-1">
              <div className="flex justify-between py-0.5">
                <span className="font-semibold text-gray-800">Total</span>
                <span className="font-semibold text-sm text-gray-800">${invoiceData.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Notes */}
      {invoiceData.notes && (
        <div className="mb-6">
          <h3 className="text-xs font-semibold text-gray-800 mb-1 uppercase tracking-wide">Notes</h3>
          <p className="text-xs text-gray-700 leading-relaxed">{invoiceData.notes}</p>
        </div>
      )}

      {/* Payment Terms */}
      <div className="border-t border-gray-200 pt-4 mb-6">
        <h3 className="text-xs font-semibold text-gray-800 mb-2 uppercase tracking-wide">Payment Information</h3>
        <div className="text-xs text-gray-700 space-y-0.5">
          <p><span className="font-medium">Payment Terms:</span> Net 30 days</p>
          <p><span className="font-medium">Wire Transfer:</span> Available upon request</p>
          <p><span className="font-medium">Reference:</span> {invoiceData.invoiceNumber}</p>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-gray-500 border-t border-gray-200 pt-3">
        <p>Thank you for your business</p>
      </div>
    </div>
  );
};
