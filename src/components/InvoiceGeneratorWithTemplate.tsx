
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { InvoicePreview } from "./InvoicePreview";
import { InvoiceTemplateSelector } from "./InvoiceTemplateSelector";
import { generatePDF } from "@/utils/pdfGenerator";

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

interface InvoiceGeneratorWithTemplateProps {
  companyData: CompanyData;
  variablesData?: VariablesData;
}

export const InvoiceGeneratorWithTemplate = ({ companyData, variablesData }: InvoiceGeneratorWithTemplateProps) => {
  const [selectedTemplate, setSelectedTemplate] = useState<'template1' | 'template2'>('template1');
  
  // Sample invoice data for preview
  const sampleInvoiceData = {
    invoiceNumber: "INV-2024-001",
    items: [
      {
        description: "Web Development Services",
        subdescription: "Custom website development and design",
        refNumber: "WEB-001",
        quantity: 1,
        price: 2500.00,
        total: 2500.00
      },
      {
        description: "Monthly Maintenance",
        subdescription: "Website hosting and maintenance services",
        quantity: 3,
        price: 150.00,
        total: 450.00
      }
    ],
    subtotal: 2950.00,
    tax: 295.00,
    total: 3245.00,
    notes: "Payment is due within 30 days. Thank you for your business!"
  };

  const handleDownloadPDF = () => {
    generatePDF('invoice-preview', `invoice-${sampleInvoiceData.invoiceNumber}-${selectedTemplate}.pdf`);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Invoice Generator</CardTitle>
          <CardDescription>Generate professional invoices with different template styles</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <InvoiceTemplateSelector 
            value={selectedTemplate}
            onChange={setSelectedTemplate}
          />
          
          <div className="flex gap-4">
            <Button onClick={handleDownloadPDF}>
              Download PDF
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="border rounded-lg overflow-hidden">
        <InvoicePreview 
          companyData={companyData}
          invoiceData={sampleInvoiceData}
          variablesData={variablesData}
          template={selectedTemplate}
        />
      </div>
    </div>
  );
};
