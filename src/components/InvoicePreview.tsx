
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
    <div className="bg-white rounded-lg shadow-2xl border-0 overflow-hidden max-w-4xl mx-auto" id="invoice-preview">
      {/* Professional Header */}
      <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
        <div className="relative p-10">
          <div className="flex justify-between items-start mb-8">
            <div className="flex items-center space-x-6">
              {companyData.logo && (
                <div className="bg-white rounded-xl p-3 shadow-lg">
                  <img src={companyData.logo} alt="Company Logo" className="h-16 w-16 object-contain" />
                </div>
              )}
              <div>
                <h1 className="text-4xl font-light tracking-wider text-white mb-2">{companyData.hqCompanyName}</h1>
                <p className="text-slate-300 text-base font-medium">Professional Services Division</p>
                <div className="w-24 h-0.5 bg-gradient-to-r from-white to-transparent mt-3"></div>
              </div>
            </div>
            <div className="text-right">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl">
                <h2 className="text-3xl font-light mb-2 text-white">INVOICE</h2>
                <p className="text-slate-200 text-sm font-mono tracking-wider">#{invoiceData.invoiceNumber}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-10 bg-gradient-to-b from-gray-50 to-white">
        {/* Company Information Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
            <div className="flex items-center mb-4">
              <div className="w-3 h-3 rounded-full mr-3" style={{ backgroundColor: companyData.brandColor }}></div>
              <h3 className="font-semibold text-gray-800 text-lg">Service Provider</h3>
            </div>
            <div className="space-y-3">
              <h4 className="font-bold text-xl text-gray-900">{companyData.hqCompanyName}</h4>
              <div className="text-sm text-gray-600 space-y-1">
                <p className="font-medium">Financial Services Building</p>
                <p>100 Vanguard Boulevard, Suite 500</p>
                <p>Valley Forge, PA 19482</p>
                <p className="font-medium pt-2" style={{ color: companyData.brandColor }}>
                  contact@{companyData.hqCompanyName.toLowerCase().replace(/\s+/g, '')}.com
                </p>
                <p className="text-gray-500">+1 (610) 648-6000</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
            <div className="flex items-center mb-4">
              <div className="w-3 h-3 bg-blue-600 rounded-full mr-3"></div>
              <h3 className="font-semibold text-gray-800 text-lg">Client Information</h3>
            </div>
            <div className="space-y-3">
              <h4 className="font-bold text-xl text-gray-900">{companyData.subsidiaryName}</h4>
              <div className="text-sm text-gray-600 space-y-1">
                <p className="font-medium text-blue-700">Attn: {companyData.generalManagerName}</p>
                <p className="text-gray-500">General Manager</p>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs font-mono text-gray-500">Client Reference</p>
                    <p className="font-semibold text-gray-700">CLI-{Date.now().toString().slice(-6)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Invoice Details Banner */}
        <div className="bg-gradient-to-r from-slate-100 to-slate-50 rounded-2xl p-8 mb-10 border border-slate-200">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Invoice Date</p>
              <p className="text-lg font-semibold text-slate-800">{currentDate}</p>
            </div>
            <div className="text-center">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Payment Due</p>
              <p className="text-lg font-semibold text-slate-800">{dueDate}</p>
            </div>
            <div className="text-center">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Terms</p>
              <p className="text-lg font-semibold text-slate-800">Net 30 Days</p>
            </div>
            <div className="text-center">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Currency</p>
              <p className="text-lg font-semibold text-slate-800">USD ($)</p>
            </div>
          </div>
        </div>

        {/* Professional Services Table */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden mb-10">
          <div className="bg-gradient-to-r from-slate-800 to-slate-700 text-white p-6">
            <h3 className="text-xl font-semibold">Professional Services</h3>
          </div>
          <table className="w-full">
            <thead className="bg-slate-700 text-white">
              <tr>
                <th className="text-left py-5 px-8 font-semibold text-sm uppercase tracking-wide">Service Description</th>
                <th className="text-center py-5 px-4 font-semibold text-sm uppercase tracking-wide">Quantity</th>
                <th className="text-right py-5 px-6 font-semibold text-sm uppercase tracking-wide">Unit Price</th>
                <th className="text-right py-5 px-8 font-semibold text-sm uppercase tracking-wide">Amount</th>
              </tr>
            </thead>
            <tbody>
              {invoiceData.items.map((item, index) => (
                <tr key={index} className={`transition-all duration-200 hover:bg-slate-50 ${index % 2 === 0 ? 'bg-white' : 'bg-slate-25'}`}>
                  <td className="py-6 px-8 border-b border-gray-100">
                    <div className="font-semibold text-gray-900 text-base">{item.description}</div>
                    <div className="text-sm text-gray-500 mt-1">Premium Professional Service</div>
                  </td>
                  <td className="py-6 px-4 text-center border-b border-gray-100">
                    <span className="inline-block bg-slate-100 rounded-full px-3 py-1 text-sm font-medium text-slate-700">
                      {item.quantity}
                    </span>
                  </td>
                  <td className="py-6 px-6 text-right border-b border-gray-100 font-semibold text-gray-700">
                    ${item.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="py-6 px-8 text-right border-b border-gray-100 font-bold text-gray-900 text-lg">
                    ${item.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Professional Totals Section */}
        <div className="flex justify-end mb-10">
          <div className="w-96">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-slate-50 to-white p-8">
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-gray-200">
                    <span className="text-gray-600 font-medium text-lg">Subtotal</span>
                    <span className="font-semibold text-gray-800 text-lg">${invoiceData.subtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-200">
                    <span className="text-gray-600 font-medium text-lg">Tax (10%)</span>
                    <span className="font-semibold text-gray-800 text-lg">${invoiceData.tax.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="bg-gradient-to-r from-slate-100 to-slate-50 rounded-xl p-6 border-2 border-slate-200">
                    <div className="flex justify-between items-center">
                      <span className="text-xl font-bold text-gray-900">Total Amount</span>
                      <span className="text-2xl font-bold" style={{ color: companyData.brandColor }}>
                        ${invoiceData.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Notes Section */}
        {invoiceData.notes && (
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 mb-10 border-l-4 border-blue-500 shadow-sm">
            <div className="flex items-center mb-4">
              <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
              <h3 className="font-bold text-blue-900 text-lg">Additional Notes</h3>
            </div>
            <p className="text-blue-800 leading-relaxed text-base">{invoiceData.notes}</p>
          </div>
        )}

        {/* Professional Payment Information */}
        <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl p-8 mb-8 border border-emerald-200 shadow-sm">
          <h3 className="font-bold text-emerald-900 text-xl mb-6">Payment Instructions</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-6 border border-emerald-100">
              <h4 className="font-semibold text-emerald-800 text-lg mb-4">Wire Transfer</h4>
              <div className="space-y-2 text-sm text-emerald-700">
                <div className="flex justify-between">
                  <span className="font-medium">Bank:</span>
                  <span>JPMorgan Chase Bank</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Account:</span>
                  <span className="font-mono">4567-8901-2345</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Routing:</span>
                  <span className="font-mono">021000021</span>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 border border-emerald-100">
              <h4 className="font-semibold text-emerald-800 text-lg mb-4">International Wire</h4>
              <div className="space-y-2 text-sm text-emerald-700">
                <div className="flex justify-between">
                  <span className="font-medium">SWIFT Code:</span>
                  <span className="font-mono">CHASUS33</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Reference:</span>
                  <span className="font-mono">{invoiceData.invoiceNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Beneficiary:</span>
                  <span>{companyData.hqCompanyName}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Professional Footer */}
        <div className="text-center border-t border-gray-200 pt-8">
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-slate-100 to-slate-50 rounded-xl p-6 inline-block">
              <p className="text-xl font-semibold text-gray-900 mb-2">Thank you for choosing {companyData.hqCompanyName}</p>
              <p className="text-gray-600">Your trusted partner in financial excellence</p>
            </div>
            <div className="text-sm text-gray-500 space-y-1">
              <p>Questions about this invoice? Contact us at <span className="font-medium text-gray-700">billing@{companyData.hqCompanyName.toLowerCase().replace(/\s+/g, '')}.com</span></p>
              <p className="text-xs">This invoice was generated electronically and is valid without physical signature • Tax ID: 12-3456789</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
