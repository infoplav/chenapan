
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Download, Wand2, Trash2 } from "lucide-react";
import { InvoicePreview } from "@/components/InvoicePreview";
import { generatePDF } from "@/utils/pdfGenerator";
import { useToast } from "@/hooks/use-toast";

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

interface InvoiceGeneratorProps {
  companyData: CompanyData;
}

export const InvoiceGenerator = ({ companyData }: InvoiceGeneratorProps) => {
  const [prompt, setPrompt] = useState("");
  const [invoiceData, setInvoiceData] = useState<{
    invoiceNumber: string;
    items: InvoiceItem[];
    subtotal: number;
    tax: number;
    total: number;
    notes: string;
  }>({
    invoiceNumber: `INV-${Date.now()}`,
    items: [],
    subtotal: 0,
    tax: 0,
    total: 0,
    notes: ""
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const generateInvoiceFromPrompt = async () => {
    if (!prompt.trim()) {
      toast({
        title: "Error",
        description: "Please enter a prompt describing the invoice.",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    
    // Simulate AI generation - in a real app, you'd call OpenAI API here
    setTimeout(() => {
      const mockItems: InvoiceItem[] = [
        {
          description: "Professional Consulting Services",
          subdescription: "Strategic business analysis and recommendations",
          refNumber: "REF-001",
          quantity: 1,
          price: 5000.00,
          total: 5000.00
        },
        {
          description: "Technical Implementation",
          subdescription: "System architecture and deployment services",
          refNumber: "REF-002",
          quantity: 2,
          price: 2500.00,
          total: 5000.00
        }
      ];

      const subtotal = mockItems.reduce((sum, item) => sum + item.total, 0);
      const tax = subtotal * 0.1; // 10% tax
      const total = subtotal + tax;

      setInvoiceData({
        invoiceNumber: `INV-${Date.now()}`,
        items: mockItems,
        subtotal,
        tax,
        total,
        notes: "Payment due within 30 days. Thank you for your business."
      });

      setIsGenerating(false);
      toast({
        title: "Success",
        description: "Invoice generated successfully!",
      });
    }, 2000);
  };

  const handleGeneratePDF = async () => {
    try {
      await generatePDF('invoice', companyData, invoiceData);
      toast({
        title: "Success",
        description: "Invoice PDF generated successfully!",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate PDF. Please try again.",
        variant: "destructive"
      });
    }
  };

  const addManualItem = () => {
    const newItem: InvoiceItem = {
      description: "New Service",
      subdescription: "",
      refNumber: "",
      quantity: 1,
      price: 0,
      total: 0
    };
    setInvoiceData({
      ...invoiceData,
      items: [...invoiceData.items, newItem]
    });
  };

  const updateItem = (index: number, field: keyof InvoiceItem, value: string | number) => {
    const updatedItems = [...invoiceData.items];
    updatedItems[index] = { ...updatedItems[index], [field]: value };
    
    if (field === 'quantity' || field === 'price') {
      updatedItems[index].total = updatedItems[index].quantity * updatedItems[index].price;
    }

    const subtotal = updatedItems.reduce((sum, item) => sum + item.total, 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    setInvoiceData({
      ...invoiceData,
      items: updatedItems,
      subtotal,
      tax,
      total
    });
  };

  const removeItem = (index: number) => {
    const updatedItems = invoiceData.items.filter((_, i) => i !== index);
    const subtotal = updatedItems.reduce((sum, item) => sum + item.total, 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    setInvoiceData({
      ...invoiceData,
      items: updatedItems,
      subtotal,
      tax,
      total
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Invoice Generator</CardTitle>
          <CardDescription>Generate invoices with detailed product information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="prompt">AI Prompt</Label>
            <Textarea
              id="prompt"
              placeholder="Describe the services or products for this invoice (e.g., 'Generate an invoice for web development services, 40 hours at $125/hour, plus hosting setup')"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={4}
            />
            <Button 
              onClick={generateInvoiceFromPrompt} 
              disabled={isGenerating}
              className="w-full"
            >
              {isGenerating ? (
                <>Generating...</>
              ) : (
                <>
                  <Wand2 className="h-4 w-4 mr-2" />
                  Generate with AI
                </>
              )}
            </Button>
          </div>

          <div className="border-t pt-4">
            <h3 className="font-medium mb-4">Manual Items</h3>
            <div className="space-y-4">
              {invoiceData.items.map((item, index) => (
                <div key={index} className="space-y-2 p-4 border rounded-lg">
                  <div className="flex justify-between items-center">
                    <h4 className="font-medium text-sm">Item {index + 1}</h4>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeItem(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <Input
                    placeholder="Description"
                    value={item.description}
                    onChange={(e) => updateItem(index, 'description', e.target.value)}
                  />
                  <Input
                    placeholder="Subdescription (optional)"
                    value={item.subdescription || ""}
                    onChange={(e) => updateItem(index, 'subdescription', e.target.value)}
                  />
                  <Input
                    placeholder="Reference Number (optional)"
                    value={item.refNumber || ""}
                    onChange={(e) => updateItem(index, 'refNumber', e.target.value)}
                  />
                  <div className="grid grid-cols-3 gap-2">
                    <Input
                      type="number"
                      placeholder="Qty"
                      value={item.quantity}
                      onChange={(e) => updateItem(index, 'quantity', Number(e.target.value))}
                    />
                    <Input
                      type="number"
                      placeholder="Price"
                      value={item.price}
                      onChange={(e) => updateItem(index, 'price', Number(e.target.value))}
                    />
                    <Input
                      type="number"
                      placeholder="Total"
                      value={item.total}
                      readOnly
                      className="bg-muted"
                    />
                  </div>
                </div>
              ))}
              <Button variant="outline" onClick={addManualItem} className="w-full">
                Add Item
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              placeholder="Additional notes for the invoice"
              value={invoiceData.notes}
              onChange={(e) => setInvoiceData({ ...invoiceData, notes: e.target.value })}
              rows={2}
            />
          </div>

          <Button 
            onClick={handleGeneratePDF} 
            className="w-full" 
            disabled={invoiceData.items.length === 0}
          >
            <Download className="h-4 w-4 mr-2" />
            Generate PDF
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Invoice Preview</CardTitle>
          <CardDescription>Live preview of your invoice</CardDescription>
        </CardHeader>
        <CardContent>
          <InvoicePreview 
            companyData={companyData}
            invoiceData={invoiceData}
          />
        </CardContent>
      </Card>
    </div>
  );
};
