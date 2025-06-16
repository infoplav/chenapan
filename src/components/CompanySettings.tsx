import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Upload, Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { LogoPositionSelect } from "./LogoPositionSelect";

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
  lawFirmGradientColor: string;
  subsidiaryAddress: string;
  subsidiaryCity: string;
  subsidiaryCountry: string;
  managerPosition: string;
  logoPosition: 'left' | 'center' | 'right';
}

interface CompanySettingsProps {
  companyData: CompanyData;
  setCompanyData: (data: CompanyData) => void;
}

export const CompanySettings = ({ companyData, setCompanyData }: CompanySettingsProps) => {
  const { toast } = useToast();

  const handleInputChange = (field: keyof CompanyData, value: string) => {
    setCompanyData({ ...companyData, [field]: value });
  };

  const handleFileUpload = (field: 'logo' | 'ceoSignature' | 'invoiceLogo' | 'lawFirmLogo', event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        handleInputChange(field, e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const saveSettings = () => {
    localStorage.setItem('companyData', JSON.stringify(companyData));
    toast({
      title: "Settings Saved",
      description: "Company settings have been saved successfully.",
    });
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Company Settings</CardTitle>
          <CardDescription>Configure your company information for document generation</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="hqCompanyName">HQ Company Name</Label>
              <Input
                id="hqCompanyName"
                value={companyData.hqCompanyName}
                onChange={(e) => handleInputChange('hqCompanyName', e.target.value)}
                placeholder="Headquarters Inc."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="hqCeoName">HQ CEO Name</Label>
              <Input
                id="hqCeoName"
                value={companyData.hqCeoName}
                onChange={(e) => handleInputChange('hqCeoName', e.target.value)}
                placeholder="John Smith"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="subsidiaryName">Subsidiary Name</Label>
              <Input
                id="subsidiaryName"
                value={companyData.subsidiaryName}
                onChange={(e) => handleInputChange('subsidiaryName', e.target.value)}
                placeholder="Subsidiary Ltd."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="generalManagerName">General Manager Name</Label>
              <Input
                id="generalManagerName"
                value={companyData.generalManagerName}
                onChange={(e) => handleInputChange('generalManagerName', e.target.value)}
                placeholder="Jane Doe"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="managerPosition">Manager Position</Label>
              <Input
                id="managerPosition"
                value={companyData.managerPosition || ''}
                onChange={(e) => handleInputChange('managerPosition', e.target.value)}
                placeholder="General Manager"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="subsidiaryAddress">Subsidiary Address</Label>
              <Input
                id="subsidiaryAddress"
                value={companyData.subsidiaryAddress || ''}
                onChange={(e) => handleInputChange('subsidiaryAddress', e.target.value)}
                placeholder="123 Business Street"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="subsidiaryCity">Subsidiary City</Label>
              <Input
                id="subsidiaryCity"
                value={companyData.subsidiaryCity || ''}
                onChange={(e) => handleInputChange('subsidiaryCity', e.target.value)}
                placeholder="Business City"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="subsidiaryCountry">Subsidiary Country</Label>
              <Input
                id="subsidiaryCountry"
                value={companyData.subsidiaryCountry || ''}
                onChange={(e) => handleInputChange('subsidiaryCountry', e.target.value)}
                placeholder="Country"
              />
            </div>
          </div>

          <LogoPositionSelect 
            value={companyData.logoPosition}
            onChange={(value) => handleInputChange('logoPosition', value)}
          />

          <div className="space-y-2">
            <Label htmlFor="brandColor">Brand Color</Label>
            <div className="flex gap-2">
              <Input
                id="brandColor"
                type="color"
                value={companyData.brandColor}
                onChange={(e) => handleInputChange('brandColor', e.target.value)}
                className="w-20 h-10"
              />
              <Input
                value={companyData.brandColor}
                onChange={(e) => handleInputChange('brandColor', e.target.value)}
                placeholder="#2563eb"
                className="flex-1"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="lawFirmColor">Law Firm Color (Start)</Label>
            <div className="flex gap-2">
              <Input
                id="lawFirmColor"
                type="color"
                value={companyData.lawFirmColor}
                onChange={(e) => handleInputChange('lawFirmColor', e.target.value)}
                className="w-20 h-10"
              />
              <Input
                value={companyData.lawFirmColor}
                onChange={(e) => handleInputChange('lawFirmColor', e.target.value)}
                placeholder="#dc2626"
                className="flex-1"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="lawFirmGradientColor">Law Firm Gradient Color (End)</Label>
            <div className="flex gap-2">
              <Input
                id="lawFirmGradientColor"
                type="color"
                value={companyData.lawFirmGradientColor || '#b91c1c'}
                onChange={(e) => handleInputChange('lawFirmGradientColor', e.target.value)}
                className="w-20 h-10"
              />
              <Input
                value={companyData.lawFirmGradientColor || '#b91c1c'}
                onChange={(e) => handleInputChange('lawFirmGradientColor', e.target.value)}
                placeholder="#b91c1c"
                className="flex-1"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="logo">Company Logo</Label>
            <div className="flex items-center gap-4">
              <Button variant="outline" asChild>
                <label htmlFor="logoUpload" className="cursor-pointer">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Logo
                </label>
              </Button>
              <input
                id="logoUpload"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFileUpload('logo', e)}
              />
              {companyData.logo && (
                <img src={companyData.logo} alt="Logo" className="h-12 w-12 object-contain" />
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="invoiceLogo">Invoice Logo</Label>
            <div className="flex items-center gap-4">
              <Button variant="outline" asChild>
                <label htmlFor="invoiceLogoUpload" className="cursor-pointer">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Invoice Logo
                </label>
              </Button>
              <input
                id="invoiceLogoUpload"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFileUpload('invoiceLogo', e)}
              />
              {companyData.invoiceLogo && (
                <img src={companyData.invoiceLogo} alt="Invoice Logo" className="h-12 w-12 object-contain" />
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="lawFirmLogo">Law Firm Logo</Label>
            <div className="flex items-center gap-4">
              <Button variant="outline" asChild>
                <label htmlFor="lawFirmLogoUpload" className="cursor-pointer">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Law Firm Logo
                </label>
              </Button>
              <input
                id="lawFirmLogoUpload"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFileUpload('lawFirmLogo', e)}
              />
              {companyData.lawFirmLogo && (
                <img src={companyData.lawFirmLogo} alt="Law Firm Logo" className="h-12 w-12 object-contain" />
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="signature">CEO Digital Signature</Label>
            <div className="flex items-center gap-4">
              <Button variant="outline" asChild>
                <label htmlFor="signatureUpload" className="cursor-pointer">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Signature
                </label>
              </Button>
              <input
                id="signatureUpload"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFileUpload('ceoSignature', e)}
              />
              {companyData.ceoSignature && (
                <img src={companyData.ceoSignature} alt="Signature" className="h-12 w-24 object-contain" />
              )}
            </div>
          </div>

          <Button onClick={saveSettings} className="w-full">
            <Save className="h-4 w-4 mr-2" />
            Save Settings
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};
