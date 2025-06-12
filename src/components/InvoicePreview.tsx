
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

interface VariablesData {
  invoiceLineColor: string;
  invoiceFromName: string;
  invoiceFromAddress: string;
  invoiceFromCity: string;
  invoiceFromCountry: string;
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
  variablesData?: VariablesData;
}

export const InvoicePreview = ({ companyData, invoiceData, variablesData }: InvoicePreviewProps) => {
  const currentDate = format(new Date(), 'MMMM dd, yyyy');
  const dueDate = format(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), 'MMMM dd, yyyy');

  return (
    <div 
      className="bg-white w-full max-w-none mx-auto shadow-sm border border-gray-100 overflow-auto" 
      id="invoice-preview" 
      style={{ 
        width: '210mm', 
        minHeight: '297mm', 
        maxHeight: '100%',
        paddingTop: '20mm',    // Top margin
        paddingBottom: '20mm', // Bottom margin  
        paddingLeft: '25mm',   // Left margin
        paddingRight: '25mm'   // Right margin
      }}
    >
      {/* Header with Invoice Logo */}
      <div className="text-right mb-10">
        {companyData.invoiceLogo ? (
          <div className="flex justify-end mb-6">
            <img src={companyData.invoiceLogo} alt="Invoice Logo" className="h-20 object-contain" />
          </div>
        ) : (
          <h1 className="text-5xl font-light text-red-700 mb-4">{variablesData?.invoiceFromName || 'Vanguard'}</h1>
        )}
        <div 
          className="w-20 h-1 ml-auto mb-8"
          style={{ backgroundColor: variablesData?.invoiceLineColor || '#dc2626' }}
        ></div>
      </div>

      {/* Invoice Title and Number */}
      <div className="flex justify-between items-start mb-12">
        <div>
          <h2 className="text-3xl font-light text-gray-800 mb-3">INVOICE</h2>
          <p className="text-lg text-gray-600">#{invoiceData.invoiceNumber}</p>
        </div>
        <div className="text-right text-base text-gray-600">
          <p className="mb-2">Date: {currentDate}</p>
          <p>Due: {dueDate}</p>
        </div>
      </div>

      {/* Company Details */}
      <div className="grid grid-cols-2 gap-20 mb-12">
        <div>
          <h3 className="text-base font-semibold text-gray-800 mb-4 uppercase tracking-wide">From</h3>
          <div className="text-base text-gray-700 space-y-2">
            <p className="font-medium text-lg">{variablesData?.invoiceFromName || 'Vanguard'}</p>
            <p>{variablesData?.invoiceFromAddress || '100 Vanguard Blvd'}</p>
            <p>{variablesData?.invoiceFromCity || 'Malvern, PA 19355'}</p>
            <p>{variablesData?.invoiceFromCountry || 'United States'}</p>
          </div>
        </div>
        
        <div>
          <h3 className="text-base font-semibold text-gray-800 mb-4 uppercase tracking-wide">Bill To</h3>
          <div className="text-base text-gray-700 space-y-2">
            <p className="font-medium text-lg">{companyData.subsidiaryName}</p>
            <p>{companyData.generalManagerName}</p>
            <p>General Manager</p>
          </div>
        </div>
      </div>

      {/* Items Table */}
      <div className="mb-10">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-4 text-base font-semibold text-gray-800 uppercase tracking-wide">Description</th>
              <th className="text-center py-4 text-base font-semibold text-gray-800 uppercase tracking-wide w-20">Qty</th>
              <th className="text-right py-4 text-base font-semibold text-gray-800 uppercase tracking-wide w-24">Rate</th>
              <th className="text-right py-4 text-base font-semibold text-gray-800 uppercase tracking-wide w-28">Amount</th>
            </tr>
          </thead>
          <tbody>
            {invoiceData.items.map((item, index) => (
              <tr key={index} className="border-b border-gray-50">
                <td className="py-5 text-gray-700">
                  <div>
                    <div className="font-medium text-base">{item.description}</div>
                    {item.subdescription && (
                      <div className="text-base text-gray-500 mt-2">{item.subdescription}</div>
                    )}
                    {item.refNumber && (
                      <div className="text-base text-gray-400 mt-2">Ref: {item.refNumber}</div>
                    )}
                  </div>
                </td>
                <td className="py-5 text-center text-base text-gray-700">{item.quantity}</td>
                <td className="py-5 text-right text-base text-gray-700">${item.price.toFixed(2)}</td>
                <td className="py-5 text-right font-medium text-base text-gray-800">${item.total.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Totals */}
      <div className="flex justify-end mb-12">
        <div className="w-64">
          <div className="space-y-3 text-base">
            <div className="flex justify-between py-2">
              <span className="text-gray-600">Subtotal</span>
              <span className="text-gray-800">${invoiceData.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-600">Tax (10%)</span>
              <span className="text-gray-800">${invoiceData.tax.toFixed(2)}</span>
            </div>
            <div className="border-t border-gray-200 pt-3">
              <div className="flex justify-between py-2">
                <span className="font-semibold text-gray-800">Total</span>
                <span className="font-semibold text-lg text-gray-800">${invoiceData.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Notes */}
      {invoiceData.notes && (
        <div className="mb-10">
          <h3 className="text-base font-semibold text-gray-800 mb-3 uppercase tracking-wide">Notes</h3>
          <p className="text-base text-gray-700 leading-relaxed">{invoiceData.notes}</p>
        </div>
      )}

      {/* Payment Terms */}
      <div className="border-t border-gray-200 pt-8 mb-10">
        <h3 className="text-base font-semibold text-gray-800 mb-4 uppercase tracking-wide">Payment Information</h3>
        <div className="text-base text-gray-700 space-y-2">
          <p><span className="font-medium">Payment Terms:</span> Net 30 days</p>
          <p><span className="font-medium">Wire Transfer:</span> Available upon request</p>
          <p><span className="font-medium">Reference:</span> {invoiceData.invoiceNumber}</p>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-auto pt-10">
        <div 
          className="w-full h-px mb-5"
          style={{ backgroundColor: variablesData?.invoiceLineColor || companyData.brandColor }}
        ></div>
        <div className="text-center">
          <p className="text-base text-gray-600 mb-3">Thank you for your business</p>
          <p className="text-sm text-gray-500">Generated by {companyData.hqCompanyName}</p>
        </div>
      </div>
    </div>
  );
};
