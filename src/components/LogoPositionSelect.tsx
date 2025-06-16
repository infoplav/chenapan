
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";

interface LogoPositionSelectProps {
  value: 'left' | 'center' | 'right';
  onChange: (value: 'left' | 'center' | 'right') => void;
}

export const LogoPositionSelect = ({ value, onChange }: LogoPositionSelectProps) => {
  return (
    <div className="space-y-2">
      <Label htmlFor="logo-position">Logo Position (Documents)</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="bg-white">
          <SelectValue placeholder="Select logo position" />
        </SelectTrigger>
        <SelectContent className="bg-white border shadow-lg z-50">
          <SelectItem value="left">Left</SelectItem>
          <SelectItem value="center">Center</SelectItem>
          <SelectItem value="right">Right</SelectItem>
        </SelectContent>
      </Select>
      <p className="text-sm text-gray-500">
        Position of company logo in documents (does not affect NDA)
      </p>
    </div>
  );
};
