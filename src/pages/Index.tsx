
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Building, CreditCard, RefreshCw, Users, Handshake, Receipt, Settings } from "lucide-react";
import { CompanySettings } from "@/components/CompanySettings";
import { DocumentGenerator } from "@/components/DocumentGenerator";
import { InvoiceGenerator } from "@/components/InvoiceGenerator";
import { VariablesSettings } from "@/components/VariablesSettings";

const Index = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'settings' | 'documents' | 'invoices' | 'variables'>('dashboard');
  const [companyData, setCompanyData] = useState({
    logo: '',
    hqCompanyName: 'Headquarters Inc.',
    hqCeoName: 'John Smith',
    subsidiaryName: 'Subsidiary Ltd.',
    generalManagerName: 'Jane Doe',
    ceoSignature: '',
    brandColor: '#2563eb',
    invoiceLogo: '',
    lawFirmLogo: '',
    lawFirmColor: '#1e40af',
    subsidiaryAddress: '',
    subsidiaryCity: '',
    subsidiaryCountry: '',
    managerPosition: ''
  });

  const [variablesData, setVariablesData] = useState({
    bankName: '',
    accountName: 'Subsidiary Ltd.',
    accountNumber: '',
    swiftBicCode: '',
    managerPosition: '',
    subsidiaryName: 'Subsidiary Ltd.',
    subsidiaryAddress: '',
    subsidiaryCity: '',
    subsidiaryCountry: '',
    companyAddress: '',
    companyCityStateZip: ''
  });

  const documentTypes = [
    { id: 'nda', name: 'NDA', icon: FileText, description: 'Non-Disclosure Agreement' },
    { id: 'bod', name: 'BOD', icon: Building, description: 'Board of Directors Resolution' },
    { id: 'payment-auth', name: 'Special Authorization Payment', icon: CreditCard, description: 'Payment Authorization Document' },
    { id: 'refund-letter', name: 'Letter of Refund', icon: RefreshCw, description: 'Refund Request Letter' },
    { id: 'partner-contract', name: 'Partners Contract', icon: Users, description: 'HQ/Investors Partnership Agreement' },
    { id: 'prestation-contract', name: 'Prestation Contract', icon: Handshake, description: 'Subsidiary/Vanguard Service Agreement' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Chenapan</h1>
          <p className="text-muted-foreground">Generate professional documents and invoices with ease</p>
        </div>

        {/* Navigation */}
        <div className="flex gap-4 mb-8">
          <Button
            variant={activeTab === 'dashboard' ? 'default' : 'outline'}
            onClick={() => setActiveTab('dashboard')}
          >
            Dashboard
          </Button>
          <Button
            variant={activeTab === 'settings' ? 'default' : 'outline'}
            onClick={() => setActiveTab('settings')}
          >
            Company Settings
          </Button>
          <Button
            variant={activeTab === 'variables' ? 'default' : 'outline'}
            onClick={() => setActiveTab('variables')}
          >
            <Settings className="h-4 w-4 mr-2" />
            Variables
          </Button>
          <Button
            variant={activeTab === 'documents' ? 'default' : 'outline'}
            onClick={() => setActiveTab('documents')}
          >
            Documents
          </Button>
          <Button
            variant={activeTab === 'invoices' ? 'default' : 'outline'}
            onClick={() => setActiveTab('invoices')}
          >
            Invoices
          </Button>
        </div>

        {/* Content */}
        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {documentTypes.map((doc) => (
              <Card key={doc.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <doc.icon className="h-5 w-5" />
                    {doc.name}
                  </CardTitle>
                  <CardDescription>{doc.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button 
                    className="w-full" 
                    onClick={() => setActiveTab('documents')}
                  >
                    Generate Document
                  </Button>
                </CardContent>
              </Card>
            ))}
            
            {/* Invoice Card */}
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Receipt className="h-5 w-5" />
                  AI Invoice Generator
                </CardTitle>
                <CardDescription>Generate invoices with detailed product information and AI assistance</CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  className="w-full" 
                  onClick={() => setActiveTab('invoices')}
                >
                  Generate Invoice
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'settings' && (
          <CompanySettings companyData={companyData} setCompanyData={setCompanyData} />
        )}

        {activeTab === 'variables' && (
          <VariablesSettings variablesData={variablesData} setVariablesData={setVariablesData} />
        )}

        {activeTab === 'documents' && (
          <DocumentGenerator companyData={companyData} documentTypes={documentTypes} variablesData={variablesData} />
        )}

        {activeTab === 'invoices' && (
          <InvoiceGenerator companyData={companyData} />
        )}
      </div>
    </div>
  );
};

export default Index;
