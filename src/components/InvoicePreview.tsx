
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
    <div className="bg-white p-8 rounded-lg shadow-sm border" id="invoice-preview">
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          {companyData.logo && (
            <img src={companyData.logo} alt="Company Logo" className="h-16 object-contain mb-4" />
          )}
          <div>
            <h1 className="text-2xl font-bold" style={{ color: companyData.brandColor }}>
              Vanguard Services
            </h1>
            <p className="text-sm text-muted-foreground">Professional Services Provider</p>
          </div>
        </div>
        <div className="text-right">
          <h2 className="text-3xl font-bold" style={{ color: companyData.brandColor }}>
            INVOICE
          </h2>
          <p className="text-sm mt-2">#{invoiceData.invoiceNumber}</p>
        </div>
      </div>

      {/* Invoice Details */}
      <div className="grid grid-cols-2 gap-8 mb-8">
        <div>
          <h3 className="font-semibold mb-2">From:</h3>
          <div className="text-sm">
            <p className="font-medium">Vanguard Services</p>
            <p>123 Business Avenue</p>
            <p>Suite 100</p>
            <p>Business City, BC 12345</p>
            <p>contact@vanguardservices.com</p>
          </div>
        </div>
        <div>
          <h3 className="font-semibold mb-2">To:</h3>
          <div className="text-sm">
            <p className="font-medium">{companyData.subsidiaryName}</p>
            <p>Attention: {companyData.generalManagerName}</p>
            <p>General Manager</p>
          </div>
        </div>
      </div>

      {/* Invoice Info */}
      <div className="grid grid-cols-2 gap-8 mb-8">
        <div>
          <p className="text-sm"><strong>Invoice Date:</strong> {currentDate}</p>
          <p className="text-sm"><strong>Due Date:</strong> {dueDate}</p>
        </div>
        <div>
          <p className="text-sm"><strong>Payment Terms:</strong> Net 30</p>
          <p className="text-sm"><strong>Currency:</strong> USD</p>
        </div>
      </div>

      {/* Items Table */}
      <div className="mb-8">
        <table className="w-full">
          <thead>
            <tr className="border-b-2" style={{ borderColor: companyData.brandColor }}>
              <th className="text-left py-2 font-semibold">Description</th>
              <th className="text-right py-2 font-semibold">Qty</th>
              <th className="text-right py-2 font-semibold">Price</th>
              <th className="text-right py-2 font-semibold">Total</th>
            </tr>
          </thead>
          <tbody>
            {invoiceData.items.map((item, index) => (
              <tr key={index} className="border-b">
                <td className="py-3 text-sm">{item.description}</td>
                <td className="py-3 text-sm text-right">{item.quantity}</td>
                <td className="py-3 text-sm text-right">${item.price.toFixed(2)}</td>
                <td className="py-3 text-sm text-right">${item.total.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Totals */}
      <div className="flex justify-end mb-8">
        <div className="w-64 space-y-2">
          <div className="flex justify-between text-sm">
            <span>Subtotal:</span>
            <span>${invoiceData.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Tax (10%):</span>
            <span>${invoiceData.tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-bold border-t pt-2" style={{ borderColor: companyData.brandColor }}>
            <span>Total:</span>
            <span>${invoiceData.total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Notes */}
      {invoiceData.notes && (
        <div className="mb-8">
          <h3 className="font-semibold mb-2">Notes:</h3>
          <p className="text-sm text-muted-foreground">{invoiceData.notes}</p>
        </div>
      )}

      {/* Footer */}
      <div className="text-center text-xs text-muted-foreground border-t pt-4">
        <p>Thank you for your business!</p>
        <p>For questions about this invoice, please contact us at billing@vanguardservices.com</p>
      </div>
    </div>
  );
};
