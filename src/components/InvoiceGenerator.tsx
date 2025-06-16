import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2, Sparkles } from "lucide-react";
import { InvoicePreview } from "./InvoicePreview";
import { InvoiceTemplateSelector } from "./InvoiceTemplateSelector";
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
  const { toast } = useToast();
  const [selectedTemplate, setSelectedTemplate] = useState<'template1' | 'template2' | 'template3'>('template1');
  const [invoiceNumber, setInvoiceNumber] = useState("INV-2024-001");
  const [aiPrompt, setAiPrompt] = useState("");
  const [isGeneratingFromAI, setIsGeneratingFromAI] = useState(false);
  const [template2Color, setTemplate2Color] = useState("#2563eb"); // Default blue
  const [template3Color, setTemplate3Color] = useState("#059669"); // Default emerald
  
  // Add missing state declarations
  const [items, setItems] = useState<InvoiceItem[]>([
    {
      description: "",
      subdescription: "",
      refNumber: "",
      quantity: 1,
      price: 0,
      total: 0
    }
  ]);
  const [notes, setNotes] = useState("");
  
  const parseAIResponse = (prompt: string) => {
    console.log("AI Prompt received:", prompt);
    
    const lowerPrompt = prompt.toLowerCase();
    
    // Extract monetary amounts from the prompt
    const moneyRegex = /(\d+(?:,\d{3})*(?:\.\d{2})?)\s*(?:usd|dollars?|\$)/i;
    const numberRegex = /(\d+(?:,\d{3})*(?:\.\d{2})?)/g;
    const moneyMatch = prompt.match(moneyRegex);
    const allNumbers = prompt.match(numberRegex);
    
    let extractedAmount = 1000; // default
    if (moneyMatch) {
      extractedAmount = parseFloat(moneyMatch[1].replace(/,/g, ''));
    } else if (allNumbers && allNumbers.length > 0) {
      // Take the largest number as likely the amount
      const numbers = allNumbers.map(n => parseFloat(n.replace(/,/g, '')));
      extractedAmount = Math.max(...numbers);
    }
    
    // Extract quantity/duration
    const monthsMatch = prompt.match(/(\d+)\s*months?/i);
    const quantity = monthsMatch ? parseInt(monthsMatch[1]) : 1;
    const pricePerUnit = quantity > 1 ? extractedAmount / quantity : extractedAmount;
    
    console.log("Extracted amount:", extractedAmount, "Quantity:", quantity, "Price per unit:", pricePerUnit);
    
    // Enhanced service type detection with IT services
    if (lowerPrompt.includes("it ") || lowerPrompt.includes("information technology") || lowerPrompt.includes("tech support") || lowerPrompt.includes("software") || lowerPrompt.includes("system")) {
      return {
        items: [
          {
            description: "IT Services",
            subdescription: "Information Technology support and services",
            refNumber: "IT-001",
            quantity: quantity,
            price: pricePerUnit,
            total: extractedAmount
          }
        ],
        notes: "IT services provided as agreed. Payment due within 30 days."
      };
    }
    
    if (lowerPrompt.includes("consulting") || lowerPrompt.includes("consultation") || lowerPrompt.includes("advisory")) {
      return {
        items: [
          {
            description: "Business Consulting Services",
            subdescription: "Strategic planning and business analysis",
            refNumber: "CONS-001",
            quantity: quantity,
            price: pricePerUnit,
            total: extractedAmount
          }
        ],
        notes: "Consulting services provided as agreed. Payment due within 15 days."
      };
    }
    
    if (lowerPrompt.includes("design") || lowerPrompt.includes("graphic") || lowerPrompt.includes("logo")) {
      return {
        items: [
          {
            description: "Graphic Design Services",
            subdescription: "Logo design and brand identity package",
            refNumber: "DES-001",
            quantity: quantity,
            price: pricePerUnit,
            total: extractedAmount
          }
        ],
        notes: "Design package includes logo variations and brand guidelines."
      };
    }
    
    if (lowerPrompt.includes("marketing") || lowerPrompt.includes("advertising") || lowerPrompt.includes("campaign")) {
      return {
        items: [
          {
            description: "Digital Marketing Campaign",
            subdescription: "Social media and online advertising management",
            refNumber: "MKT-001",
            quantity: quantity,
            price: pricePerUnit,
            total: extractedAmount
          }
        ],
        notes: "Monthly marketing services. Payment terms: Net 30 days."
      };
    }
    
    if (lowerPrompt.includes("web") || lowerPrompt.includes("website") || lowerPrompt.includes("development")) {
      return {
        items: [
          {
            description: "Web Development Services",
            subdescription: "Custom website development and implementation",
            refNumber: "WEB-001",
            quantity: quantity,
            price: pricePerUnit,
            total: extractedAmount
          }
        ],
        notes: "Website development including responsive design and SEO optimization."
      };
    }
    
    // Default fallback with extracted amount
    return {
      items: [
        {
          description: "Professional Services",
          subdescription: "Custom service delivery based on requirements",
          refNumber: "SERV-001",
          quantity: quantity,
          price: pricePerUnit,
          total: extractedAmount
        }
      ],
      notes: "Professional services as discussed. Thank you for your business!"
    };
  };

  const generateFromAI = async () => {
    console.log("Generate from AI clicked, prompt:", aiPrompt);
    
    if (!aiPrompt.trim()) {
      toast({
        title: "Error",
        description: "Please enter a description for the invoice",
        variant: "destructive"
      });
      return;
    }

    setIsGeneratingFromAI(true);
    
    try {
      console.log("Starting AI generation...");
      
      // Simulate AI processing delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const aiData = parseAIResponse(aiPrompt);
      console.log("AI generated data:", aiData);
      
      setItems(aiData.items);
      setNotes(aiData.notes);
      
      toast({
        title: "Success",
        description: "Invoice generated from AI prompt!",
      });
      
      console.log("AI generation completed successfully");
    } catch (error) {
      console.error("Error generating from AI:", error);
      toast({
        title: "Error",
        description: "Failed to generate invoice from AI prompt",
        variant: "destructive"
      });
    } finally {
      setIsGeneratingFromAI(false);
    }
  };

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
    notes,
    template2Color,
    template3Color
  };

  const handleDownloadPDF = async () => {
    try {
      await generatePDF('invoice', companyData, invoiceData);
      toast({
        title: "Success",
        description: "PDF downloaded successfully!",
      });
    } catch (error) {
      console.error('PDF generation error:', error);
      toast({
        title: "Error", 
        description: "Failed to generate PDF. Please try again.",
        variant: "destructive"
      });
    }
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

          {/* Template Color Customization */}
          {(selectedTemplate === 'template2' || selectedTemplate === 'template3') && (
            <div className="space-y-4">
              <h3 className="text-sm font-medium">Template Color</h3>
              <div className="flex items-center space-x-4">
                <Label htmlFor="template-color">Accent Color</Label>
                <input
                  id="template-color"
                  type="color"
                  value={selectedTemplate === 'template2' ? template2Color : template3Color}
                  onChange={(e) => selectedTemplate === 'template2' ? setTemplate2Color(e.target.value) : setTemplate3Color(e.target.value)}
                  className="w-12 h-8 rounded border border-gray-300 cursor-pointer"
                />
                <span className="text-sm text-gray-600">
                  {selectedTemplate === 'template2' ? template2Color : template3Color}
                </span>
              </div>
            </div>
          )}
          
          {/* AI Prompt Section */}
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-blue-700">
                <Sparkles className="h-5 w-5" />
                AI Invoice Generator
              </CardTitle>
              <CardDescription>Describe your invoice and let AI fill the details automatically</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="ai-prompt">Describe your invoice</Label>
                <Textarea
                  id="ai-prompt"
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="e.g., 'Invoice for 3 months of marketing consulting services at $500 per month' or 'Logo design project for a tech startup, $800 total'"
                  rows={3}
                />
              </div>
              <Button 
                onClick={generateFromAI} 
                disabled={isGeneratingFromAI}
                className="w-full"
              >
                <Sparkles className="h-4 w-4 mr-2" />
                {isGeneratingFromAI ? "Generating..." : "Generate Invoice with AI"}
              </Button>
            </CardContent>
          </Card>
          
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
