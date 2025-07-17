
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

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
  jurisdiction: string;
  lawsCountry: string;
  ceoName: string;
  generalManagerName: string;
  bodAttentionCity: string;
  bodAttentionCountry: string;
}

interface VariablesSettingsProps {
  variablesData: VariablesData;
  setVariablesData: (data: VariablesData) => void;
}

export const VariablesSettings = ({ variablesData, setVariablesData }: VariablesSettingsProps) => {
  const { toast } = useToast();

  const handleSave = () => {
    console.log('Saving variables data:', variablesData);
    toast({
      title: "Success",
      description: "Variables saved successfully!",
    });
  };

  const handleInputChange = (field: keyof VariablesData, value: string) => {
    console.log(`Updating ${field} to:`, value);
    setVariablesData({
      ...variablesData,
      [field]: value
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Document Variables</h2>
        <p className="text-muted-foreground">Configure variables that appear in your documents</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bank Information */}
        <Card>
          <CardHeader>
            <CardTitle>Bank Information</CardTitle>
            <CardDescription>Banking details for refund letters</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="bankName">Bank Name</Label>
              <Input
                id="bankName"
                value={variablesData.bankName}
                onChange={(e) => handleInputChange('bankName', e.target.value)}
                placeholder="Enter bank name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="accountName">Account Name</Label>
              <Input
                id="accountName"
                value={variablesData.accountName}
                onChange={(e) => handleInputChange('accountName', e.target.value)}
                placeholder="Enter account name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="accountNumber">Account Number</Label>
              <Input
                id="accountNumber"
                value={variablesData.accountNumber}
                onChange={(e) => handleInputChange('accountNumber', e.target.value)}
                placeholder="Enter account number"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="swiftBicCode">SWIFT/BIC Code</Label>
              <Input
                id="swiftBicCode"
                value={variablesData.swiftBicCode}
                onChange={(e) => handleInputChange('swiftBicCode', e.target.value)}
                placeholder="Enter SWIFT/BIC code"
              />
            </div>
          </CardContent>
        </Card>

        {/* Address Information */}
        <Card>
          <CardHeader>
            <CardTitle>Address Information</CardTitle>
            <CardDescription>Company and subsidiary address details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="managerPosition">Manager's Position</Label>
              <Input
                id="managerPosition"
                value={variablesData.managerPosition}
                onChange={(e) => handleInputChange('managerPosition', e.target.value)}
                placeholder="Enter manager's position"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="subsidiaryName">Subsidiary Name</Label>
              <Input
                id="subsidiaryName"
                value={variablesData.subsidiaryName}
                onChange={(e) => handleInputChange('subsidiaryName', e.target.value)}
                placeholder="Enter subsidiary name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="subsidiaryAddress">Subsidiary Address</Label>
              <Input
                id="subsidiaryAddress"
                value={variablesData.subsidiaryAddress}
                onChange={(e) => handleInputChange('subsidiaryAddress', e.target.value)}
                placeholder="Enter subsidiary address"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="subsidiaryCity">Subsidiary City</Label>
              <Input
                id="subsidiaryCity"
                value={variablesData.subsidiaryCity}
                onChange={(e) => handleInputChange('subsidiaryCity', e.target.value)}
                placeholder="Enter subsidiary city"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="subsidiaryCountry">Subsidiary Country</Label>
              <Input
                id="subsidiaryCountry"
                value={variablesData.subsidiaryCountry}
                onChange={(e) => handleInputChange('subsidiaryCountry', e.target.value)}
                placeholder="Enter subsidiary country"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="companyAddress">Company Address</Label>
              <Input
                id="companyAddress"
                value={variablesData.companyAddress}
                onChange={(e) => handleInputChange('companyAddress', e.target.value)}
                placeholder="Enter company address"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="companyCityStateZip">Company City, State, Zip</Label>
              <Input
                id="companyCityStateZip"
                value={variablesData.companyCityStateZip}
                onChange={(e) => handleInputChange('companyCityStateZip', e.target.value)}
                placeholder="Enter city, state, zip code"
              />
            </div>
          </CardContent>
        </Card>

        {/* Invoice Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Invoice Settings</CardTitle>
            <CardDescription>Invoice-specific configuration</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="invoiceLineColor">Invoice Line Color</Label>
              <div className="flex gap-2">
                <Input
                  id="invoiceLineColor"
                  type="color"
                  value={variablesData.invoiceLineColor}
                  onChange={(e) => handleInputChange('invoiceLineColor', e.target.value)}
                  className="w-20"
                />
                <Input
                  value={variablesData.invoiceLineColor}
                  onChange={(e) => handleInputChange('invoiceLineColor', e.target.value)}
                  placeholder="#dc2626"
                  className="flex-1"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="invoiceFromName">Invoice From - Company Name</Label>
              <Input
                id="invoiceFromName"
                value={variablesData.invoiceFromName}
                onChange={(e) => handleInputChange('invoiceFromName', e.target.value)}
                placeholder="Enter company name for invoices"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="invoiceFromAddress">Invoice From - Address</Label>
              <Input
                id="invoiceFromAddress"
                value={variablesData.invoiceFromAddress}
                onChange={(e) => handleInputChange('invoiceFromAddress', e.target.value)}
                placeholder="Enter invoice address"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="invoiceFromCity">Invoice From - City</Label>
              <Input
                id="invoiceFromCity"
                value={variablesData.invoiceFromCity}
                onChange={(e) => handleInputChange('invoiceFromCity', e.target.value)}
                placeholder="Enter city"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="invoiceFromCountry">Invoice From - Country</Label>
              <Input
                id="invoiceFromCountry"
                value={variablesData.invoiceFromCountry}
                onChange={(e) => handleInputChange('invoiceFromCountry', e.target.value)}
                placeholder="Enter country"
              />
            </div>
          </CardContent>
        </Card>

        {/* Document Customization */}
        <Card>
          <CardHeader>
            <CardTitle>Document Customization</CardTitle>
            <CardDescription>Customize document text and branding</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="companyLetterhead">Company Letterhead Text</Label>
              <Input
                id="companyLetterhead"
                value={variablesData.companyLetterhead}
                onChange={(e) => handleInputChange('companyLetterhead', e.target.value)}
                placeholder="e.g., Company Letterhead"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="footerText">Footer Text</Label>
              <Input
                id="footerText"
                value={variablesData.footerText}
                onChange={(e) => handleInputChange('footerText', e.target.value)}
                placeholder="e.g., Generated by Headquarters Inc."
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="lawsCountry">Laws Country (for NDA)</Label>
              <Input
                id="lawsCountry"
                value={variablesData.lawsCountry}
                onChange={(e) => handleInputChange('lawsCountry', e.target.value)}
                placeholder="e.g., Delaware"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="jurisdiction">Jurisdiction (for NDA)</Label>
              <Input
                id="jurisdiction"
                value={variablesData.jurisdiction}
                onChange={(e) => handleInputChange('jurisdiction', e.target.value)}
                placeholder="e.g., Delaware, United States"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="ceoName">CEO Name (for NDA)</Label>
              <Input
                id="ceoName"
                value={variablesData.ceoName}
                onChange={(e) => handleInputChange('ceoName', e.target.value)}
                placeholder="e.g., John Smith"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="generalManagerName">General Manager Name (for NDA)</Label>
              <Input
                id="generalManagerName"
                value={variablesData.generalManagerName}
                onChange={(e) => handleInputChange('generalManagerName', e.target.value)}
                placeholder="e.g., Jane Doe"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="bodAttentionCity">BOD Attention City</Label>
              <Input
                id="bodAttentionCity"
                value={variablesData.bodAttentionCity}
                onChange={(e) => handleInputChange('bodAttentionCity', e.target.value)}
                placeholder="e.g., London"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="bodAttentionCountry">BOD Attention Country</Label>
              <Input
                id="bodAttentionCountry"
                value={variablesData.bodAttentionCountry}
                onChange={(e) => handleInputChange('bodAttentionCountry', e.target.value)}
                placeholder="e.g., United Kingdom"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end">
        <Button onClick={handleSave} className="flex items-center gap-2">
          <Save className="h-4 w-4" />
          Save Variables
        </Button>
      </div>
    </div>
  );
};
