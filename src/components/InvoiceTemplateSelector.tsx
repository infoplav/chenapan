
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface InvoiceTemplateSelectorProps {
  value: 'template1' | 'template2' | 'template3';
  onChange: (value: 'template1' | 'template2' | 'template3') => void;
}

export const InvoiceTemplateSelector = ({ value, onChange }: InvoiceTemplateSelectorProps) => {
  return (
    <div className="space-y-2">
      <Label htmlFor="invoice-template">Invoice Template</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger>
          <SelectValue placeholder="Select template" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="template1">Template 1 - Classic Red</SelectItem>
          <SelectItem value="template2">Template 2 - Modern Blue</SelectItem>
          <SelectItem value="template3">Template 3 - Minimalist Green</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};
