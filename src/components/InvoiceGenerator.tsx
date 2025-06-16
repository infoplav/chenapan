
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2 } from "lucide-react";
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

interface InvoiceItem {
  description: string;
  subdescription: string;
  refNumber: string;
  quantity: number;
  price: number;
  total: number;
}

interface InvoiceGeneratorProps {
  companyData: CompanyData;
  variablesData?: VariablesData;
}

export const InvoiceGenerator = ({ companyData, variablesData }: InvoiceGeneratorProps) => {
  const [selectedTemplate, setSelectedTemplate] = useState<'template1' | 'template2'>('template1');
  const [invoiceNumber, setInvoiceNumber] = useState("INV-2024-001");
  const [items, setItems] = useState<InvoiceItem[]>([
    {
      description: "Web Development Services",
      subdescription: "Custom website development and design",
      refNumber: "WEB-001",
      quantity: 1,
      price: 2500.00,
      total: 2500.00
    }
  ]);
  const [notes, setNotes] = useState("Payment is due within 30 days. Thank you for your business!");

  const addItem = () => {
    const newItem: InvoiceItem = {
      description: "",
      subdescription: "",
      refNumber: "",
      quantity: 1,
      price: 0,
      total: 0
    };
    setItems([...items, newItem]);
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const updateItem = (index: number, field: keyof InvoiceItem, value: string | number) => {
    const updatedItems = [...items];
    updatedItems[index] = { ...updatedItems[index], [field]: value };
    
    if (field === 'quantity' || field === 'price') {
      updatedItems[index].total = updatedItems[index].quantity * updatedItems[index].price;
    }
    
    setItems(updatedItems);
  };

  const subtotal = items.reduce((sum, item) => sum + item.total, 0);
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + tax;

  const invoiceData = {
    invoiceNumber,
    items,
    subtotal,
    tax,
    total,
    notes
  };

  const handleDownloadPDF = () => {
    generatePDF('invoice-preview', `invoice-${invoiceNumber}-${selectedTemplate}.pdf`);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Invoice Generator</CardTitle>
          <CardDescription>Create professional invoices with customizable templates</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <InvoiceTemplateSelector 
            value={selectedTemplate}
            onChange={setSelectedTemplate}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="invoice-number">Invoice Number</Label>
              <Input
                id="invoice-number"
                value={invoiceNumber}
                onChange={(e) => setInvoiceNumber(e.target.value)}
                placeholder="INV-2024-001"
              />
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold">Invoice Items</h3>
              <Button onClick={addItem} size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Add Item
              </Button>
            </div>

            {items.map((item, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                    <div>
                      <Label htmlFor={`description-${index}`}>Description</Label>
                      <Input
                        id={`description-${index}`}
                        value={item.description}
                        onChange={(e) => updateItem(index, 'description', e.target.value)}
                        placeholder="Service or product name"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`subdescription-${index}`}>Subdescription</Label>
                      <Input
                        id={`subdescription-${index}`}
                        value={item.subdescription}
                        onChange={(e) => updateItem(index, 'subdescription', e.target.value)}
                        placeholder="Additional details"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`ref-${index}`}>Reference Number</Label>
                      <Input
                        id={`ref-${index}`}
                        value={item.refNumber}
                        onChange={(e) => updateItem(index, 'refNumber', e.target.value)}
                        placeholder="REF-001"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                    <div>
                      <Label htmlFor={`quantity-${index}`}>Quantity</Label>
                      <Input
                        id={`quantity-${index}`}
                        type="number"
                        value={item.quantity}
                        onChange={(e) => updateItem(index, 'quantity', parseInt(e.target.value) || 0)}
                        min="0"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`price-${index}`}>Price</Label>
                      <Input
                        id={`price-${index}`}
                        type="number"
                        step="0.01"
                        value={item.price}
                        onChange={(e) => updateItem(index, 'price', parseFloat(e.target.value) || 0)}
                        min="0"
                      />
                    </div>
                    <div>
                      <Label>Total</Label>
                      <p className="text-lg font-semibold">${item.total.toFixed(2)}</p>
                    </div>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => removeItem(index)}
                      disabled={items.length === 1}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div>
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Payment terms, thank you message, etc."
              rows={3}
            />
          </div>

          <div className="flex justify-between items-center pt-4 border-t">
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Subtotal: ${subtotal.toFixed(2)}</p>
              <p className="text-sm text-muted-foreground">Tax (10%): ${tax.toFixed(2)}</p>
              <p className="text-lg font-semibold">Total: ${total.toFixed(2)}</p>
            </div>
            <Button onClick={handleDownloadPDF}>
              Download PDF
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="border rounded-lg overflow-hidden">
        <InvoicePreview 
          companyData={companyData}
          invoiceData={invoiceData}
          variablesData={variablesData}
          template={selectedTemplate}
        />
      </div>
    </div>
  );
};
