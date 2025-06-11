
import { format } from "date-fns";

interface CompanyData {
  logo: string;
  hqCompanyName: string;
  hqCeoName: string;
  subsidiaryName: string;
  generalManagerName: string;
  ceoSignature: string;
  brandColor: string;
}

interface InvoiceItem {
  description: string;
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
    <div className="bg-white rounded-lg shadow-lg border border-gray-100 overflow-hidden" id="invoice-preview">
      {/* Header with gradient background */}
      <div className="bg-gradient-to-r from-red-700 to-red-600 p-8 text-white" style={{ background: `linear-gradient(to right, ${companyData.brandColor}, ${companyData.brandColor}cc)` }}>
        <div className="flex justify-between items-start">
          <div className="flex items-center space-x-4">
            {companyData.logo && (
              <img src={companyData.logo} alt="Company Logo" className="h-16 w-16 object-contain bg-white rounded-lg p-2" />
            )}
            <div>
              <h1 className="text-3xl font-bold tracking-wide">{companyData.hqCompanyName}</h1>
              <p className="text-white/80 text-sm font-medium">Professional Services</p>
              <div className="w-16 h-1 bg-white rounded-full mt-2"></div>
            </div>
          </div>
          <div className="text-right">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <h2 className="text-2xl font-bold mb-1">INVOICE</h2>
              <p className="text-white/80 text-sm">#{invoiceData.invoiceNumber}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8">
        {/* Company Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="bg-gray-50 rounded-lg p-6 border-l-4" style={{ borderColor: companyData.brandColor }}>
            <h3 className="font-bold text-gray-800 mb-3 flex items-center">
              <div className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: companyData.brandColor }}></div>
              From
            </h3>
            <div className="space-y-1 text-sm text-gray-700">
              <p className="font-semibold text-lg text-gray-800">{companyData.hqCompanyName}</p>
              <p>123 Professional Plaza</p>
              <p>Suite 500, Business District</p>
              <p>New York, NY 10001</p>
              <p className="font-medium" style={{ color: companyData.brandColor }}>contact@{companyData.hqCompanyName.toLowerCase().replace(/\s+/g, '')}.com</p>
              <p className="text-gray-600">+1 (555) 123-4567</p>
            </div>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-6 border-l-4 border-blue-600">
            <h3 className="font-bold text-gray-800 mb-3 flex items-center">
              <div className="w-2 h-2 bg-blue-600 rounded-full mr-2"></div>
              Bill To
            </h3>
            <div className="space-y-1 text-sm text-gray-700">
              <p className="font-semibold text-lg text-gray-800">{companyData.subsidiaryName}</p>
              <p className="font-medium text-blue-600">Attention: {companyData.generalManagerName}</p>
              <p className="text-gray-600">General Manager</p>
              <div className="mt-3 pt-3 border-t border-gray-200">
                <p className="text-xs text-gray-500">Client ID: SUB-{Date.now().toString().slice(-6)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Invoice Information */}
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-6 mb-8 border">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Invoice Date</p>
              <p className="text-sm font-bold text-gray-800 mt-1">{currentDate}</p>
            </div>
            <div className="text-center">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Due Date</p>
              <p className="text-sm font-bold text-gray-800 mt-1">{dueDate}</p>
            </div>
            <div className="text-center">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Payment Terms</p>
              <p className="text-sm font-bold text-gray-800 mt-1">Net 30</p>
            </div>
            <div className="text-center">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Currency</p>
              <p className="text-sm font-bold text-gray-800 mt-1">USD</p>
            </div>
          </div>
        </div>

        {/* Items Table */}
        <div className="mb-8 overflow-hidden rounded-lg border border-gray-200">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-gray-800 to-gray-700 text-white">
              <tr>
                <th className="text-left py-4 px-6 font-semibold text-sm uppercase tracking-wide">Description</th>
                <th className="text-center py-4 px-4 font-semibold text-sm uppercase tracking-wide">Qty</th>
                <th className="text-right py-4 px-4 font-semibold text-sm uppercase tracking-wide">Price</th>
                <th className="text-right py-4 px-6 font-semibold text-sm uppercase tracking-wide">Total</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {invoiceData.items.map((item, index) => (
                <tr key={index} className={`border-b transition-colors hover:bg-gray-50 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}>
                  <td className="py-4 px-6">
                    <div className="font-medium text-gray-800">{item.description}</div>
                    <div className="text-xs text-gray-500 mt-1">Professional Service</div>
                  </td>
                  <td className="py-4 px-4 text-center font-medium text-gray-700">{item.quantity}</td>
                  <td className="py-4 px-4 text-right font-medium text-gray-700">${item.price.toFixed(2)}</td>
                  <td className="py-4 px-6 text-right font-bold text-gray-800">${item.total.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals Section */}
        <div className="flex justify-end mb-8">
          <div className="w-80">
            <div className="bg-gray-50 rounded-lg p-6 border">
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-600 font-medium">Subtotal:</span>
                  <span className="font-semibold text-gray-800">${invoiceData.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-600 font-medium">Tax (10%):</span>
                  <span className="font-semibold text-gray-800">${invoiceData.tax.toFixed(2)}</span>
                </div>
                <div className="border-t border-gray-300 pt-3">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-800">Total Amount:</span>
                    <span className="text-xl font-bold" style={{ color: companyData.brandColor }}>${invoiceData.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Notes Section */}
        {invoiceData.notes && (
          <div className="bg-blue-50 rounded-lg p-6 mb-8 border-l-4 border-blue-500">
            <h3 className="font-bold text-blue-800 mb-2 flex items-center">
              <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
              Notes
            </h3>
            <p className="text-blue-700 leading-relaxed">{invoiceData.notes}</p>
          </div>
        )}

        {/* Payment Information */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6 mb-6 border border-green-200">
          <h3 className="font-bold text-green-800 mb-3">Payment Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="font-semibold text-green-700">Bank Transfer:</p>
              <p className="text-green-600">Account: 1234567890</p>
              <p className="text-green-600">Routing: 987654321</p>
            </div>
            <div>
              <p className="font-semibold text-green-700">Wire Transfer:</p>
              <p className="text-green-600">SWIFT: {companyData.hqCompanyName.slice(0, 4).toUpperCase()}US33</p>
              <p className="text-green-600">Reference: {invoiceData.invoiceNumber}</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center border-t border-gray-200 pt-6">
          <div className="space-y-2">
            <p className="text-lg font-semibold text-gray-800">Thank you for your business!</p>
            <p className="text-sm text-gray-600">For questions about this invoice, please contact us at billing@{companyData.hqCompanyName.toLowerCase().replace(/\s+/g, '')}.com</p>
            <p className="text-xs text-gray-500">This invoice was generated electronically and is valid without signature.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
