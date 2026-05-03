import React from "react";
import { useForm } from "react-hook-form";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { NumberFormat } from "../../types/quotation.types";

interface NumberFormatModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (format: NumberFormat) => void;
  currentFormat?: NumberFormat;
}

const NUMBER_SYSTEMS = [
  { id: "india", label: "GYD 1,23,45,679", sub: "India - English (Lakhs)" },
  { id: "us", label: "GYD 12,345,679", sub: "United States - English (Millions)" },
  { id: "guyana", label: "$12,345,679", sub: "Guyana - English (English)" },
];

const DECIMAL_OPTIONS = [
  { id: "default", label: "Default" },
  { id: "0", label: "99" },
  { id: "1", label: "99.0" },
  { id: "2", label: "99.00" },
  { id: "3", label: "99.000" },
  { id: "4", label: "99.0000" },
];

const NumberFormatModal: React.FC<NumberFormatModalProps> = ({
  open, onClose, onSave, currentFormat,
}) => {
  const { register, watch, setValue, handleSubmit } = useForm<NumberFormat>({
    defaultValues: currentFormat ?? {
      system: "guyana",
      decimalDigits: "default",
      roundOffQuantity: false,
      roundOffRate: false,
      customSymbol: "",
    },
  });

  const system = watch("system");
  const decimalDigits = watch("decimalDigits");

  const onSubmit = (values: NumberFormat) => {
    onSave(values);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Number and Currency Format</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <p className="text-sm text-gray-500">Change Number Systems</p>

          {/* Number Format Selection */}
          <div>
            <Label className="text-sm font-semibold mb-3 block">Select Number Format</Label>
            <div className="space-y-2">
              {NUMBER_SYSTEMS.map((ns) => (
                <label
                  key={ns.id}
                  className={`flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                    system === ns.id
                      ? "border-purple-600 bg-purple-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <input
                    type="radio"
                    checked={system === ns.id}
                    onChange={() => setValue("system", ns.id as NumberFormat["system"])}
                    className="accent-purple-600"
                  />
                  <div>
                    <p className="text-sm font-semibold">{ns.label}</p>
                    <p className="text-xs text-gray-500">{ns.sub}</p>
                  </div>
                </label>
              ))}
            </div>

            <div className="mt-3">
              <Select>
                <SelectTrigger className="text-sm">
                  <SelectValue placeholder="Choose From Other Countries" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="eu">European (1.234.567)</SelectItem>
                  <SelectItem value="swiss">Swiss (1'234'567)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Decimal Digits */}
          <div>
            <Label className="text-sm font-semibold mb-3 block">Select Decimal Digits</Label>
            <div className="grid grid-cols-3 gap-2">
              {DECIMAL_OPTIONS.map((opt) => (
                <label
                  key={opt.id}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <input
                    type="radio"
                    checked={decimalDigits === opt.id}
                    onChange={() => setValue("decimalDigits", opt.id as NumberFormat["decimalDigits"])}
                    className="accent-purple-600"
                  />
                  <span className="text-sm">{opt.label}</span>
                </label>
              ))}
            </div>

            <div className="mt-3 space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <Checkbox
                  checked={watch("roundOffQuantity")}
                  onCheckedChange={(c) => setValue("roundOffQuantity", !!c)}
                  className="data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600"
                />
                <span className="text-sm">Apply Round-off to Quantity</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <Checkbox
                  checked={watch("roundOffRate")}
                  onCheckedChange={(c) => setValue("roundOffRate", !!c)}
                  className="data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600"
                />
                <span className="text-sm">Apply Round-off to Rate</span>
              </label>
            </div>
          </div>

          {/* Custom Currency Symbol */}
          <div>
            <Label className="text-sm font-semibold mb-2 block">Add Custom Currency Symbol</Label>
            <Input
              {...register("customSymbol")}
              placeholder="Enter custom symbol (e.g. ₹, $, €)"
              className="text-sm"
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
            <Button type="submit" className="bg-purple-600 hover:bg-purple-700 text-white">
              Save Changes
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default NumberFormatModal;
