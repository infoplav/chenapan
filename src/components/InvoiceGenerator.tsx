
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Plus, Trash2, Download, Wand2, Sparkles } from "lucide-react";
import { InvoicePreview } from "./InvoicePreview";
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
  invoiceLogo: string;
  lawFirmLogo: string;
  lawFirmColor: string;
  subsidiaryAddress: string;
  subsidiaryCity: string;
  subsidiaryCountry: string;
  managerPosition: string;
}

interface VariablesData {
  bankName: string;
  accountName: string;
  accountNumber: string;
  swiftBicCode: string;
  managerPosition: string;
  subsidiaryName: string;
  subsidiaryAddress: string;
  subsidiaryCity: string;
  subsidiaryCountry: string;
  companyAddress: string;
  companyCityStateZip: string;
  companyLetterhead: string;
  footerText: string;
  invoiceLineColor: string;
  invoiceFromName: string;
  invoiceFromAddress: string;
  invoiceFromCity: string;
  invoiceFromCountry: string;
}

interface InvoiceGeneratorProps {
  companyData: CompanyData;
  variablesData: VariablesData;
}

interface LineItem {
  id: string;
  description: string;
  subdescription?: string;
  refNumber?: string;
  quantity: number;
  rate: number;
  amount: number;
}

export const InvoiceGenerator = ({ companyData, variablesData }: InvoiceGeneratorProps) => {
  const [invoiceData, setInvoiceData] = useState({
    invoiceNumber: `INV-${Date.now()}`,
    invoiceDate: new Date().toISOString().split('T')[0],
    dueDate: '',
    billToName: '',
    billToAddress: '',
    billToCity: '',
    billToCountry: '',
    notes: '',
    terms: 'Payment is due within 30 days of invoice date.'
  });

  const [lineItems, setLineItems] = useState<LineItem[]>([
    {
      id: '1',
      description: '',
      subdescription: '',
      refNumber: '',
      quantity: 1,
      rate: 0,
      amount: 0
    }
  ]);

  const [aiPrompt, setAiPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const addLineItem = () => {
    const newItem: LineItem = {
      id: Date.now().toString(),
      description: '',
      subdescription: '',
      refNumber: '',
      quantity: 1,
      rate: 0,
      amount: 0
    };
    setLineItems([...lineItems, newItem]);
  };

  const removeLineItem = (id: string) => {
    if (lineItems.length > 1) {
      setLineItems(lineItems.filter(item => item.id !== id));
    }
  };

  const updateLineItem = (id: string, field: keyof LineItem, value: string | number) => {
    setLineItems(lineItems.map(item => {
      if (item.id === id) {
        const updatedItem = { ...item, [field]: value };
        if (field === 'quantity' || field === 'rate') {
          updatedItem.amount = updatedItem.quantity * updatedItem.rate;
        }
        return updatedItem;
      }
      return item;
    }));
  };

  const calculateSubtotal = () => {
    return lineItems.reduce((sum, item) => sum + item.amount, 0);
  };

  const calculateTax = () => {
    return calculateSubtotal() * 0.1; // 10% tax
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateTax();
  };

  const handleAIGenerate = async () => {
    if (!aiPrompt.trim()) {
      toast({
        title: "Error",
        description: "Please enter a description for what you want to invoice.",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    
    try {
      // Simulate AI generation with predefined responses based on common prompts
      const responses = {
        'consulting': {
          items: [
            { description: 'Business Consulting Services', subdescription: 'Strategic planning and market analysis', refNumber: 'CONS-001', quantity: 20, rate: 150 },
            { description: 'Strategy Development', subdescription: 'Long-term business strategy formulation', refNumber: 'STRAT-002', quantity: 10, rate: 200 },
            { description: 'Implementation Support', subdescription: 'Ongoing implementation guidance', refNumber: 'IMPL-003', quantity: 15, rate: 120 }
          ],
          notes: 'Thank you for choosing our consulting services. All work has been completed according to the agreed specifications.'
        },
        'software': {
          items: [
            { description: 'Software Development', subdescription: 'Custom application development', refNumber: 'DEV-001', quantity: 40, rate: 100 },
            { description: 'Testing & QA', subdescription: 'Comprehensive testing and quality assurance', refNumber: 'QA-002', quantity: 10, rate: 80 },
            { description: 'Deployment & Setup', subdescription: 'Production deployment and configuration', refNumber: 'DEPLOY-003', quantity: 5, rate: 120 }
          ],
          notes: 'Software development project completed successfully with all deliverables met.'
        },
        'design': {
          items: [
            { description: 'UI/UX Design Services', subdescription: 'User interface and experience design', refNumber: 'UI-001', quantity: 25, rate: 90 },
            { description: 'Brand Identity Package', subdescription: 'Complete brand identity and guidelines', refNumber: 'BRAND-002', quantity: 1, rate: 500 },
            { description: 'Design Revisions', subdescription: 'Client-requested design modifications', refNumber: 'REV-003', quantity: 5, rate: 75 }
          ],
          notes: 'Design work completed with client approval on all deliverables.'
        },
        'marketing': {
          items: [
            { description: 'Digital Marketing Campaign', subdescription: 'Multi-platform digital marketing strategy', refNumber: 'MARK-001', quantity: 30, rate: 80 },
            { description: 'Content Creation', subdescription: 'Blog posts, social media, and web content', refNumber: 'CONT-002', quantity: 20, rate: 60 },
            { description: 'Analytics & Reporting', subdescription: 'Performance tracking and detailed reports', refNumber: 'ANAL-003', quantity: 8, rate: 100 }
          ],
          notes: 'Marketing campaign successfully executed with measurable results delivered.'
        }
      };

      // Simple keyword matching for AI simulation
      const prompt = aiPrompt.toLowerCase();
      let selectedResponse = responses['consulting']; // default

      if (prompt.includes('software') || prompt.includes('development') || prompt.includes('coding')) {
        selectedResponse = responses['software'];
      } else if (prompt.includes('design') || prompt.includes('ui') || prompt.includes('ux')) {
        selectedResponse = responses['design'];
      } else if (prompt.includes('marketing') || prompt.includes('campaign') || prompt.includes('advertising')) {
        selectedResponse = responses['marketing'];
      }

      // Generate new line items
      const newItems = selectedResponse.items.map((item, index) => ({
        id: (Date.now() + index).toString(),
        description: item.description,
        subdescription: item.subdescription,
        refNumber: item.refNumber,
        quantity: item.quantity,
        rate: item.rate,
        amount: item.quantity * item.rate
      }));

      setLineItems(newItems);
      setInvoiceData(prev => ({
        ...prev,
        notes: selectedResponse.notes
      }));

      toast({
        title: "Success",
        description: "Invoice content generated successfully!",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate content. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadPDF = async () => {
    try {
      const previewInvoiceData = {
        invoiceNumber: invoiceData.invoiceNumber,
        items: lineItems.map(item => ({
          description: item.description,
          subdescription: item.subdescription,
          refNumber: item.refNumber,
          quantity: item.quantity,
          price: item.rate,
          total: item.amount
        })),
        subtotal: calculateSubtotal(),
        tax: calculateTax(),
        total: calculateTotal(),
        notes: invoiceData.notes
      };
      await generatePDF('invoice', companyData, previewInvoiceData);
    } catch (error) {
      console.error('Error generating PDF:', error);
    }
  };

  // Transform lineItems to match InvoicePreview's expected format
  const previewInvoiceData = {
    invoiceNumber: invoiceData.invoiceNumber,
    items: lineItems.map(item => ({
      description: item.description,
      subdescription: item.subdescription,
      refNumber: item.refNumber,
      quantity: item.quantity,
      price: item.rate,
      total: item.amount
    })),
    subtotal: calculateSubtotal(),
    tax: calculateTax(),
    total: calculateTotal(),
    notes: invoiceData.notes
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Invoice Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5" />
            AI Invoice Generator
          </CardTitle>
          <CardDescription>Create professional invoices with AI assistance and detailed product information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* AI Prompt Section */}
          <Card className="border-dashed border-2 border-primary/20 bg-primary/5">
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-3">
                  <Wand2 className="h-4 w-4 text-primary" />
                  <Label className="text-sm font-medium">AI Invoice Assistant</Label>
                </div>
                <Textarea
                  placeholder="Describe what you're invoicing for... (e.g., 'Consulting services for Q4 2024', 'Software development project', 'Design work for website redesign')"
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  className="min-h-[80px]"
                />
                <Button 
                  onClick={handleAIGenerate} 
                  disabled={isGenerating || !aiPrompt.trim()}
                  className="w-full"
                >
                  <Wand2 className="h-4 w-4 mr-2" />
                  {isGenerating ? 'Generating...' : 'Generate Invoice Content'}
                </Button>
              </div>
            </CardContent>
          </Card>

          <Separator />

          {/* Invoice Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="invoiceNumber">Invoice Number</Label>
              <Input
                id="invoiceNumber"
                value={invoiceData.invoiceNumber}
                onChange={(e) => setInvoiceData({...invoiceData, invoiceNumber: e.target.value})}
              />
            </div>
            <div>
              <Label htmlFor="invoiceDate">Invoice Date</Label>
              <Input
                id="invoiceDate"
                type="date"
                value={invoiceData.invoiceDate}
                onChange={(e) => setInvoiceData({...invoiceData, invoiceDate: e.target.value})}
              />
            </div>
            <div>
              <Label htmlFor="dueDate">Due Date</Label>
              <Input
                id="dueDate"
                type="date"
                value={invoiceData.dueDate}
                onChange={(e) => setInvoiceData({...invoiceData, dueDate: e.target.value})}
              />
            </div>
          </div>

          <Separator />

          {/* Bill To */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Bill To</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="billToName">Name/Company</Label>
                <Input
                  id="billToName"
                  value={invoiceData.billToName}
                  onChange={(e) => setInvoiceData({...invoiceData, billToName: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="billToAddress">Address</Label>
                <Input
                  id="billToAddress"
                  value={invoiceData.billToAddress}
                  onChange={(e) => setInvoiceData({...invoiceData, billToAddress: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="billToCity">City</Label>
                <Input
                  id="billToCity"
                  value={invoiceData.billToCity}
                  onChange={(e) => setInvoiceData({...invoiceData, billToCity: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="billToCountry">Country</Label>
                <Input
                  id="billToCountry"
                  value={invoiceData.billToCountry}
                  onChange={(e) => setInvoiceData({...invoiceData, billToCountry: e.target.value})}
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* Line Items */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Line Items</h3>
              <Button onClick={addLineItem}>
                <Plus className="h-4 w-4 mr-2" />
                Add Item
              </Button>
            </div>
            
            <div className="space-y-4">
              {lineItems.map((item) => (
                <div key={item.id} className="border rounded-lg p-4 space-y-3">
                  <div className="grid grid-cols-12 gap-3 items-end">
                    <div className="col-span-4">
                      <Label>Description</Label>
                      <Input
                        value={item.description}
                        onChange={(e) => updateLineItem(item.id, 'description', e.target.value)}
                        placeholder="Item description"
                      />
                    </div>
                    <div className="col-span-2">
                      <Label>Quantity</Label>
                      <Input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => updateLineItem(item.id, 'quantity', parseFloat(e.target.value) || 0)}
                      />
                    </div>
                    <div className="col-span-2">
                      <Label>Rate</Label>
                      <Input
                        type="number"
                        step="0.01"
                        value={item.rate}
                        onChange={(e) => updateLineItem(item.id, 'rate', parseFloat(e.target.value) || 0)}
                      />
                    </div>
                    <div className="col-span-2">
                      <Label>Amount</Label>
                      <Input
                        value={item.amount.toFixed(2)}
                        readOnly
                        className="bg-muted"
                      />
                    </div>
                    <div className="col-span-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => removeLineItem(item.id)}
                        disabled={lineItems.length === 1}
                        className="w-full"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <Label>Sub-description (Optional)</Label>
                      <Input
                        value={item.subdescription || ''}
                        onChange={(e) => updateLineItem(item.id, 'subdescription', e.target.value)}
                        placeholder="Additional details..."
                      />
                    </div>
                    <div>
                      <Label>Reference Number (Optional)</Label>
                      <Input
                        value={item.refNumber || ''}
                        onChange={(e) => updateLineItem(item.id, 'refNumber', e.target.value)}
                        placeholder="REF-001"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="mt-6 space-y-2 max-w-md ml-auto">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>${calculateSubtotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (10%):</span>
                <span>${calculateTax().toFixed(2)}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-semibold">
                <span>Total:</span>
                <span>${calculateTotal().toFixed(2)}</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Notes and Terms */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                value={invoiceData.notes}
                onChange={(e) => setInvoiceData({...invoiceData, notes: e.target.value})}
                placeholder="Additional notes..."
              />
            </div>
            <div>
              <Label htmlFor="terms">Terms & Conditions</Label>
              <Textarea
                id="terms"
                value={invoiceData.terms}
                onChange={(e) => setInvoiceData({...invoiceData, terms: e.target.value})}
                placeholder="Payment terms..."
              />
            </div>
          </div>

          <div className="flex justify-end">
            <Button onClick={handleDownloadPDF}>
              <Download className="h-4 w-4 mr-2" />
              Download PDF
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Invoice Preview */}
      <div className="lg:sticky lg:top-4">
        <InvoicePreview 
          companyData={companyData} 
          invoiceData={previewInvoiceData}
          variablesData={variablesData}
        />
      </div>
    </div>
  );
};
