import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Download, Edit } from "lucide-react";
import { DocumentPreview } from "@/components/DocumentPreview";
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
  lawFirmLogo?: string;
  lawFirmColor?: string;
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
  jurisdiction: string;
  lawsCountry: string;
  ceoName: string;
  generalManagerName: string;
  bodAttentionCity: string;
  bodAttentionCountry: string;
}

interface DocumentType {
  id: string;
  name: string;
  icon: any;
  description: string;
}

interface DocumentGeneratorProps {
  companyData: CompanyData;
  documentTypes: DocumentType[];
  variablesData: VariablesData;
}

export const DocumentGenerator = ({ companyData, documentTypes, variablesData }: DocumentGeneratorProps) => {
  const [selectedDocument, setSelectedDocument] = useState<string>('');
  const [isEditing, setIsEditing] = useState(false);
  const [documentData, setDocumentData] = useState<any>({
    customTitle: '',
    customContent: '',
    customTerms: '',
    customNotes: ''
  });
  const { toast } = useToast();

  const handleGeneratePDF = async () => {
    if (!selectedDocument) {
      toast({
        title: "Error",
        description: "Please select a document type first.",
        variant: "destructive"
      });
      return;
    }

    try {
      await generatePDF(selectedDocument, companyData, documentData);
      toast({
        title: "Success",
        description: "PDF generated successfully!",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate PDF. Please try again.",
        variant: "destructive"
      });
    }
  };

  const handleDocumentChange = (value: string) => {
    setSelectedDocument(value);
    setIsEditing(false);
    // Reset document data when changing document type
    setDocumentData({
      customTitle: '',
      customContent: '',
      customTerms: '',
      customNotes: ''
    });
  };

  const renderEditForm = () => {
    if (!selectedDocument) return null;

    return (
      <div className="space-y-4 pt-4 border-t">
        <div className="flex items-center justify-between">
          <h3 className="font-medium">Edit Document Content</h3>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsEditing(!isEditing)}
          >
            <Edit className="h-4 w-4 mr-2" />
            {isEditing ? 'Hide Editor' : 'Edit Content'}
          </Button>
        </div>

        {isEditing && (
          <div className="space-y-4">
            <div>
              <Label htmlFor="customTitle">Custom Title (optional)</Label>
              <Input
                id="customTitle"
                value={documentData.customTitle}
                onChange={(e) => setDocumentData({ ...documentData, customTitle: e.target.value })}
                placeholder="Enter custom document title"
              />
            </div>

            {selectedDocument === 'nda' && (
              <>
                <div>
                  <Label htmlFor="customTerms">Custom Terms</Label>
                  <Textarea
                    id="customTerms"
                    value={documentData.customTerms}
                    onChange={(e) => setDocumentData({ ...documentData, customTerms: e.target.value })}
                    placeholder="Add custom terms or modify existing ones..."
                    className="min-h-[100px]"
                  />
                </div>
                <div>
                  <Label htmlFor="confidentialityPeriod">Confidentiality Period</Label>
                  <Input
                    id="confidentialityPeriod"
                    value={documentData.confidentialityPeriod || '5 years'}
                    onChange={(e) => setDocumentData({ ...documentData, confidentialityPeriod: e.target.value })}
                    placeholder="e.g., 5 years, 10 years, indefinite"
                  />
                </div>
              </>
            )}

            {selectedDocument === 'bod' && (
              <>
                <div>
                  <Label htmlFor="recipientName">Recipient Full Name</Label>
                  <Input
                    id="recipientName"
                    value={documentData.recipientName}
                    onChange={(e) => setDocumentData({ ...documentData, recipientName: e.target.value })}
                    placeholder="Mr. John Smith"
                  />
                </div>
                <div>
                  <Label htmlFor="recipientLastName">Recipient Last Name</Label>
                  <Input
                    id="recipientLastName"
                    value={documentData.recipientLastName}
                    onChange={(e) => setDocumentData({ ...documentData, recipientLastName: e.target.value })}
                    placeholder="Smith"
                  />
                </div>
                <div>
                  <Label htmlFor="newEntityName">New Entity Name</Label>
                  <Input
                    id="newEntityName"
                    value={documentData.newEntityName || 'New European Holding S.A.'}
                    onChange={(e) => setDocumentData({ ...documentData, newEntityName: e.target.value })}
                    placeholder="New European Holding S.A."
                  />
                </div>
              </>
            )}

            {selectedDocument === 'payment-auth' && (
              <div>
                <Label htmlFor="authorizationDetails">Authorization Details</Label>
                <Textarea
                  id="authorizationDetails"
                  value={documentData.authorizationDetails}
                  onChange={(e) => setDocumentData({ ...documentData, authorizationDetails: e.target.value })}
                  placeholder="Specify authorization details..."
                  className="min-h-[100px]"
                />
              </div>
            )}

            {selectedDocument === 'refund-letter' && (
              <>
                <div>
                  <Label htmlFor="refundAmount">Refund Amount</Label>
                  <Input
                    id="refundAmount"
                    value={documentData.refundAmount}
                    onChange={(e) => setDocumentData({ ...documentData, refundAmount: e.target.value })}
                    placeholder="Enter refund amount"
                  />
                </div>
                <div>
                  <Label htmlFor="refundReason">Reason for Refund</Label>
                  <Textarea
                    id="refundReason"
                    value={documentData.refundReason}
                    onChange={(e) => setDocumentData({ ...documentData, refundReason: e.target.value })}
                    placeholder="Explain the reason for the refund..."
                    className="min-h-[80px]"
                  />
                </div>
              </>
            )}

            <div>
              <Label htmlFor="customNotes">Additional Notes</Label>
              <Textarea
                id="customNotes"
                value={documentData.customNotes}
                onChange={(e) => setDocumentData({ ...documentData, customNotes: e.target.value })}
                placeholder="Add any additional notes or modifications..."
                className="min-h-[80px]"
              />
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Document Configuration</CardTitle>
          <CardDescription>Select and configure your document</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Document Type</Label>
            <Select value={selectedDocument} onValueChange={handleDocumentChange}>
              <SelectTrigger>
                <SelectValue placeholder="Select a document type" />
              </SelectTrigger>
              <SelectContent>
                {documentTypes.map((doc) => (
                  <SelectItem key={doc.id} value={doc.id}>
                    {doc.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {renderEditForm()}

          <Button onClick={handleGeneratePDF} className="w-full" disabled={!selectedDocument}>
            <Download className="h-4 w-4 mr-2" />
            Generate PDF
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Document Preview</CardTitle>
          <CardDescription>Live preview of your document</CardDescription>
        </CardHeader>
        <CardContent>
          {selectedDocument ? (
            <DocumentPreview 
              documentType={selectedDocument} 
              companyData={companyData}
              documentData={documentData}
              variablesData={variablesData}
            />
          ) : (
            <div className="flex items-center justify-center h-96 text-muted-foreground">
              Select a document type to see preview
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
