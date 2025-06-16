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
  template2Color?: string;
  template3Color?: string;
}

interface InvoicePreviewProps {
  companyData: CompanyData;
  invoiceData: InvoiceData;
  variablesData?: VariablesData;
  template?: 'template1' | 'template2' | 'template3';
}

export const InvoicePreview = ({ companyData, invoiceData, variablesData, template = 'template1' }: InvoicePreviewProps) => {
  const currentDate = format(new Date(), 'MMMM dd, yyyy');
  const dueDate = format(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), 'MMMM dd, yyyy');

  const renderTemplate1 = () => (
    <div 
      className="bg-white w-full max-w-none mx-auto shadow-sm border border-gray-100 overflow-auto" 
      id="invoice-preview" 
      style={{ 
        width: '210mm', 
        minHeight: '297mm', 
        maxHeight: '100%',
        paddingTop: '20mm',
        paddingBottom: '20mm',
        paddingLeft: '25mm',
        paddingRight: '25mm'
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

  const renderTemplate2 = () => {
    const accentColor = invoiceData.template2Color || '#2563eb';
    
    return (
      <div 
        className="bg-white w-full max-w-none mx-auto shadow-sm border border-gray-100 overflow-auto" 
        id="invoice-preview" 
        style={{ 
          width: '210mm', 
          minHeight: '297mm', 
          maxHeight: '100%',
          paddingTop: '20mm',
          paddingBottom: '20mm',
          paddingLeft: '25mm',
          paddingRight: '25mm'
        }}
      >
        {/* Minimalist Header */}
        <div className="flex justify-between items-start mb-16">
          <div>
            {companyData.invoiceLogo ? (
              <img src={companyData.invoiceLogo} alt="Invoice Logo" className="h-12 object-contain mb-6" />
            ) : (
              <h1 className="text-3xl font-light text-gray-900 mb-6">{variablesData?.invoiceFromName || 'Vanguard'}</h1>
            )}
            <div className="text-sm text-gray-600 space-y-1">
              <p>{variablesData?.invoiceFromAddress || '100 Vanguard Blvd'}</p>
              <p>{variablesData?.invoiceFromCity || 'Malvern, PA 19355'}</p>
              <p>{variablesData?.invoiceFromCountry || 'United States'}</p>
            </div>
          </div>
          
          <div className="text-right">
            <h2 className="text-4xl font-light text-gray-900 mb-4">INVOICE</h2>
            <div className="w-16 h-0.5 ml-auto mb-4" style={{ backgroundColor: accentColor }}></div>
            <p className="text-sm text-gray-600 mb-6">#{invoiceData.invoiceNumber}</p>
            <div className="text-sm text-gray-600 space-y-1">
              <p>Date: {currentDate}</p>
              <p>Due: {dueDate}</p>
            </div>
          </div>
        </div>

        {/* Bill To Section */}
        <div className="mb-16">
          <div className="border-l-2 pl-4" style={{ borderColor: accentColor }}>
            <p className="text-xs font-medium uppercase tracking-widest mb-2" style={{ color: accentColor }}>Bill To</p>
            <div className="text-gray-900 space-y-1">
              <p className="font-medium text-base">{companyData.subsidiaryName}</p>
              <p>{companyData.generalManagerName}</p>
              <p className="text-gray-600">General Manager</p>
            </div>
          </div>
        </div>

        {/* Clean Items Table */}
        <div className="mb-16">
          <div className="grid grid-cols-12 gap-6 py-4 border-b border-gray-200 text-xs font-medium text-gray-600 uppercase tracking-widest">
            <div className="col-span-6">Description</div>
            <div className="col-span-2 text-center">Qty</div>
            <div className="col-span-2 text-right">Rate</div>
            <div className="col-span-2 text-right">Amount</div>
          </div>
          
          {invoiceData.items.map((item, index) => (
            <div key={index} className="grid grid-cols-12 gap-6 py-6 border-b border-gray-100 last:border-b-0">
              <div className="col-span-6">
                <div className="font-medium text-gray-900 mb-1">{item.description}</div>
                {item.subdescription && (
                  <div className="text-sm text-gray-500 mb-1">{item.subdescription}</div>
                )}
                {item.refNumber && (
                  <div className="text-xs text-gray-400">Ref: {item.refNumber}</div>
                )}
              </div>
              <div className="col-span-2 text-center text-gray-700">{item.quantity}</div>
              <div className="col-span-2 text-right text-gray-700">${item.price.toFixed(2)}</div>
              <div className="col-span-2 text-right font-medium text-gray-900">${item.total.toFixed(2)}</div>
            </div>
          ))}
        </div>

        {/* Minimalist Totals */}
        <div className="flex justify-end mb-16">
          <div className="w-72">
            <div className="space-y-4 text-sm">
              <div className="flex justify-between py-2 text-gray-600">
                <span>Subtotal</span>
                <span>${invoiceData.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between py-2 text-gray-600">
                <span>Tax (10%)</span>
                <span>${invoiceData.tax.toFixed(2)}</span>
              </div>
              <div className="border-t pt-4" style={{ borderColor: accentColor }}>
                <div className="flex justify-between py-2">
                  <span className="font-medium text-gray-900">Total</span>
                  <span className="text-xl font-light text-gray-900">${invoiceData.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Notes */}
        {invoiceData.notes && (
          <div className="mb-16">
            <div className="max-w-lg">
              <p className="text-xs font-medium uppercase tracking-widest mb-3" style={{ color: accentColor }}>Notes</p>
              <p className="text-sm text-gray-700 leading-relaxed">{invoiceData.notes}</p>
            </div>
          </div>
        )}

        {/* Payment Information */}
        <div className="mb-16">
          <div className="max-w-lg">
            <p className="text-xs font-medium uppercase tracking-widest mb-4" style={{ color: accentColor }}>Payment Information</p>
            <div className="text-sm text-gray-700 space-y-2">
              <p><span className="text-gray-500">Payment Terms:</span> Net 30 days</p>
              <p><span className="text-gray-500">Wire Transfer:</span> Available upon request</p>
              <p><span className="text-gray-500">Reference:</span> {invoiceData.invoiceNumber}</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-8 border-t border-gray-100">
          <div className="flex justify-between items-center">
            <div className="text-xs text-gray-500">
              Generated by {companyData.hqCompanyName}
            </div>
            <div className="w-8 h-0.5" style={{ backgroundColor: accentColor }}></div>
          </div>
        </div>
      </div>
    );
  };

  const renderTemplate3 = () => {
    const accentColor = invoiceData.template3Color || '#059669';
    
    return (
      <div 
        className="bg-white w-full max-w-none mx-auto shadow-sm border border-gray-100 overflow-auto" 
        id="invoice-preview" 
        style={{ 
          width: '210mm', 
          minHeight: '297mm', 
          maxHeight: '100%',
          paddingTop: '20mm',
          paddingBottom: '20mm',
          paddingLeft: '25mm',
          paddingRight: '25mm'
        }}
      >
        {/* Minimalist Header */}
        <div className="flex justify-between items-start mb-16">
          <div>
            {companyData.invoiceLogo ? (
              <img src={companyData.invoiceLogo} alt="Invoice Logo" className="h-12 object-contain mb-6" />
            ) : (
              <h1 className="text-2xl font-normal text-gray-900 mb-6">{variablesData?.invoiceFromName || 'Vanguard'}</h1>
            )}
            <div className="text-sm text-gray-600 space-y-1">
              <p>{variablesData?.invoiceFromAddress || '100 Vanguard Blvd'}</p>
              <p>{variablesData?.invoiceFromCity || 'Malvern, PA 19355'}</p>
              <p>{variablesData?.invoiceFromCountry || 'United States'}</p>
            </div>
          </div>
          
          <div className="text-right">
            <div className="mb-8">
              <h2 className="text-4xl font-extralight text-gray-900 mb-2 tracking-wide">INVOICE</h2>
              <div className="w-16 h-0.5 ml-auto mb-4" style={{ backgroundColor: accentColor }}></div>
              <p className="text-sm text-gray-600">#{invoiceData.invoiceNumber}</p>
            </div>
            
            <div className="text-sm text-gray-600 space-y-1">
              <p>Date: {currentDate}</p>
              <p>Due: {dueDate}</p>
            </div>
          </div>
        </div>

        {/* Bill To Section */}
        <div className="mb-16">
          <div className="inline-block">
            <div className="border-l-2 pl-4" style={{ borderColor: accentColor }}>
              <p className="text-xs font-medium uppercase tracking-widest mb-2" style={{ color: accentColor }}>Bill To</p>
              <div className="text-sm text-gray-900 space-y-1">
                <p className="font-medium text-base">{companyData.subsidiaryName}</p>
                <p>{companyData.generalManagerName}</p>
                <p className="text-gray-600">General Manager</p>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Items Table */}
        <div className="mb-16">
          <div className="grid grid-cols-12 gap-6 py-4 border-b border-gray-200 text-xs font-medium text-gray-600 uppercase tracking-widest">
            <div className="col-span-6">Description</div>
            <div className="col-span-2 text-center">Qty</div>
            <div className="col-span-2 text-right">Rate</div>
            <div className="col-span-2 text-right">Amount</div>
          </div>
          
          {invoiceData.items.map((item, index) => (
            <div key={index} className="grid grid-cols-12 gap-6 py-6 border-b border-gray-100 last:border-b-0">
              <div className="col-span-6">
                <div className="font-medium text-gray-900 mb-1">{item.description}</div>
                {item.subdescription && (
                  <div className="text-sm text-gray-500 mb-1">{item.subdescription}</div>
                )}
                {item.refNumber && (
                  <div className="text-xs text-gray-400">Ref: {item.refNumber}</div>
                )}
              </div>
              <div className="col-span-2 text-center text-gray-700">{item.quantity}</div>
              <div className="col-span-2 text-right text-gray-700">${item.price.toFixed(2)}</div>
              <div className="col-span-2 text-right font-medium text-gray-900">${item.total.toFixed(2)}</div>
            </div>
          ))}
        </div>

        {/* Minimalist Totals */}
        <div className="flex justify-end mb-16">
          <div className="w-72">
            <div className="space-y-4 text-sm">
              <div className="flex justify-between py-2 text-gray-600">
                <span>Subtotal</span>
                <span>${invoiceData.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between py-2 text-gray-600">
                <span>Tax (10%)</span>
                <span>${invoiceData.tax.toFixed(2)}</span>
              </div>
              <div className="border-t border-gray-200 pt-4">
                <div className="flex justify-between py-2">
                  <span className="font-medium text-gray-900">Total</span>
                  <span className="text-xl font-light text-gray-900">${invoiceData.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Notes with Clean Styling */}
        {invoiceData.notes && (
          <div className="mb-16">
            <div className="max-w-lg">
              <p className="text-xs font-medium uppercase tracking-widest mb-3" style={{ color: accentColor }}>Notes</p>
              <p className="text-sm text-gray-700 leading-relaxed">{invoiceData.notes}</p>
            </div>
          </div>
        )}

        {/* Payment Information */}
        <div className="mb-16">
          <div className="max-w-lg">
            <p className="text-xs font-medium uppercase tracking-widest mb-4" style={{ color: accentColor }}>Payment Information</p>
            <div className="text-sm text-gray-700 space-y-2">
              <p><span className="text-gray-500">Payment Terms:</span> Net 30 days</p>
              <p><span className="text-gray-500">Wire Transfer:</span> Available upon request</p>
              <p><span className="text-gray-500">Reference:</span> {invoiceData.invoiceNumber}</p>
            </div>
          </div>
        </div>

        {/* Minimal Footer */}
        <div className="pt-8 border-t border-gray-100">
          <div className="flex justify-between items-center">
            <div className="text-xs text-gray-500">
              Generated by {companyData.hqCompanyName}
            </div>
            <div className="w-8 h-0.5" style={{ backgroundColor: accentColor }}></div>
          </div>
        </div>
      </div>
    );
  };

  if (template === 'template3') return renderTemplate3();
  return template === 'template2' ? renderTemplate2() : renderTemplate1();
};
