
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Download } from "lucide-react";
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
}

export const DocumentGenerator = ({ companyData, documentTypes }: DocumentGeneratorProps) => {
  const [selectedDocument, setSelectedDocument] = useState<string>('');
  const [documentData, setDocumentData] = useState<any>({});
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

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Document Configuration</CardTitle>
          <CardDescription>Select and configure your document</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Document Type</label>
            <Select value={selectedDocument} onValueChange={setSelectedDocument}>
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

          {selectedDocument && (
            <div className="space-y-4 pt-4 border-t">
              <h3 className="font-medium">Document Variables</h3>
              <p className="text-sm text-muted-foreground">
                All company information will be automatically filled from your settings.
              </p>
            </div>
          )}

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
