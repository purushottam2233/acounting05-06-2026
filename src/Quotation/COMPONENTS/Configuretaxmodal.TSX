import React from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Plus } from "lucide-react";
import { taxConfigSchema, TaxConfigFormValues } from "../../schemas/quotation.schema";
import { usePlacesOfSupply } from "../../hooks/useQuotationQueries";
import { TaxConfig } from "../../types/quotation.types";

interface ConfigureTaxModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (config: TaxConfig) => void;
  currentConfig?: TaxConfig;
}

const TAX_TYPES = ["GST (India)", "VAT", "Sales Tax", "None"];

const ConfigureTaxModal: React.FC<ConfigureTaxModalProps> = ({
  open, onClose, onSave, currentConfig,
}) => {
  const { data: placesOfSupply = [] } = usePlacesOfSupply();

  const { register, handleSubmit, setValue, watch, control, formState: { errors } } =
    useForm<TaxConfigFormValues>({
      resolver: zodResolver(taxConfigSchema),
      defaultValues: currentConfig ?? {
        taxType: "GST (India)",
        placeOfSupply: "Other Territory",
        gstType: "CGST_SGST",
        cesses: [{ id: "1", name: "", applyInInvoice: true }],
        isReverseChargeApplicable: false,
      },
    });

  const { fields: cessFields, append, remove } = useFieldArray({
    control,
    name: "cesses",
  });

  const gstType = watch("gstType");
  const taxType = watch("taxType");

  const onSubmit = (values: TaxConfigFormValues) => {
    onSave(values as TaxConfig);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Configure Tax</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* 1. Tax Type */}
          <div>
            <Label className="text-sm font-medium mb-2 block">
              1. Select Tax Type <span className="text-red-500">*</span>
            </Label>
            <Select
              defaultValue={currentConfig?.taxType || "GST (India)"}
              onValueChange={(v) => setValue("taxType", v)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {TAX_TYPES.map((t) => (
                  <SelectItem key={t} value={t}>{t}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* 2. Place of Supply */}
          {taxType === "GST (India)" && (
            <div>
              <Label className="text-sm font-medium mb-2 block">
                2. Place of Supply <span className="text-red-500">*</span>
              </Label>
              <Select
                defaultValue={currentConfig?.placeOfSupply || "Other Territory"}
                onValueChange={(v) => setValue("placeOfSupply", v)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="max-h-52">
                  {placesOfSupply.map((p) => (
                    <SelectItem key={p} value={p}>{p}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {/* 3. GST Type */}
          {taxType === "GST (India)" && (
            <div>
              <Label className="text-sm font-medium mb-2 block">
                3. GST Type <span className="text-red-500">*</span>
              </Label>
              <div className="flex gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value="IGST"
                    checked={gstType === "IGST"}
                    onChange={() => setValue("gstType", "IGST")}
                    className="accent-purple-600"
                  />
                  <span className="text-sm">IGST</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value="CGST_SGST"
                    checked={gstType === "CGST_SGST"}
                    onChange={() => setValue("gstType", "CGST_SGST")}
                    className="accent-purple-600"
                  />
                  <span className="text-sm">CGST & SGST</span>
                </label>
              </div>
            </div>
          )}

          {/* 4. Cesses */}
          <div>
            <Label className="text-sm font-medium mb-2 block">4. Cesses</Label>
            <div className="space-y-2">
              {cessFields.map((field, index) => (
                <div key={field.id} className="flex items-center gap-3">
                  <Input
                    {...register(`cesses.${index}.name`)}
                    placeholder="Cess name"
                    className="flex-1 text-sm"
                  />
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={watch(`cesses.${index}.applyInInvoice`)}
                      onCheckedChange={(c) => setValue(`cesses.${index}.applyInInvoice`, c)}
                      className="data-[state=checked]:bg-purple-600"
                    />
                    <span className="text-xs text-gray-600 whitespace-nowrap">Apply in invoice</span>
                  </div>
                </div>
              ))}
              <button
                type="button"
                className="flex items-center gap-1 text-sm text-purple-600 hover:text-purple-700 mt-1"
                onClick={() => append({ id: Date.now().toString(), name: "", applyInInvoice: false })}
              >
                <Plus className="w-3 h-3" />
                Add additional Cess
              </button>
            </div>
          </div>

          {/* 5. Other Options */}
          <div>
            <Label className="text-sm font-medium mb-2 block">5. Other Options</Label>
            <label className="flex items-center gap-2 cursor-pointer">
              <Checkbox
                checked={watch("isReverseChargeApplicable")}
                onCheckedChange={(c) => setValue("isReverseChargeApplicable", !!c)}
                className="data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600"
              />
              <span className="text-sm">Is Reverse Charge Applicable?</span>
            </label>
          </div>

          <DialogFooter className="gap-2">
            <Button type="button" variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" className="bg-purple-600 hover:bg-purple-700 text-white">
              Save Changes
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ConfigureTaxModal;