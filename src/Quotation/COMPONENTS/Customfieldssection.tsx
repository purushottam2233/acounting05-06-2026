import React, { useState } from "react";
import { UseFormReturn, useFieldArray } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon, Settings, X, Plus, ChevronDown } from "lucide-react";
import { format } from "date-fns";
import { QuotationFormValues } from "../../schemas/quotation.schema";
import { useCustomFields } from "../../hooks/useQuotationQueries";
import { CustomField } from "../../types/quotation.types";

interface CustomFieldsSectionProps {
  form: UseFormReturn<QuotationFormValues>;
}

const CustomFieldsSection: React.FC<CustomFieldsSectionProps> = ({ form }) => {
  const [fieldSelectorOpen, setFieldSelectorOpen] = useState(false);
  const { data: availableFields = [] } = useCustomFields();

  const { fields, append, remove, update } = useFieldArray({
    control: form.control,
    name: "customFields",
  });

  const addField = (field: CustomField) => {
    const alreadyAdded = fields.some((f) => f.id === field.id);
    if (!alreadyAdded) {
      append({ id: field.id, name: field.name, value: "", type: field.type });
    }
    setFieldSelectorOpen(false);
  };

  const handleValueChange = (index: number, value: string) => {
    const field = fields[index];
    update(index, { ...field, value });
  };

  return (
    <div className="space-y-3">
      {fields.map((field, index) => (
        <div key={field.id} className="flex items-start gap-4">
          <div className="w-32 pt-2">
            <span className="text-sm text-gray-700 font-medium underline decoration-dashed">
              {field.name}
            </span>
          </div>
          <div className="flex-1 flex items-center gap-2">
            {field.type === "date" ? (
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="flex-1 justify-start text-left h-9 text-sm">
                    <CalendarIcon className="w-3.5 h-3.5 mr-2 text-gray-400" />
                    {field.value ? format(new Date(field.value), "MMM dd, yyyy") : "Pick date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={field.value ? new Date(field.value) : undefined}
                    onSelect={(d) => handleValueChange(index, d?.toISOString() || "")}
                  />
                </PopoverContent>
              </Popover>
            ) : (
              <Input
                value={field.value}
                onChange={(e) => handleValueChange(index, e.target.value)}
                placeholder="Enter value"
                className="flex-1 h-9 text-sm"
              />
            )}
            <button
              type="button"
              onClick={() => remove(index)}
              className="text-purple-400 hover:text-purple-600 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}

      {/* Field Selector */}
      <div className="relative">
        <Select
          open={fieldSelectorOpen}
          onOpenChange={setFieldSelectorOpen}
          value=""
        >
          <SelectTrigger
            className="text-sm text-gray-500 w-64"
            onClick={() => setFieldSelectorOpen((o) => !o)}
          >
            <SelectValue placeholder="Select any custom field" />
          </SelectTrigger>
          <SelectContent>
            {availableFields
              .filter((af) => !fields.some((f) => f.id === af.id))
              .map((af) => (
                <SelectItem
                  key={af.id}
                  value={af.id}
                  onSelect={() => addField(af)}
                >
                  {af.name}
                </SelectItem>
              ))}
            <div className="border-t mt-1 pt-1">
              <button
                type="button"
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-purple-600 hover:bg-purple-50 rounded"
                onClick={() => {
                  setFieldSelectorOpen(false);
                  // Trigger "add new custom field" flow
                }}
              >
                <Plus className="w-3.5 h-3.5" />
                Add New Custom Field
              </button>
            </div>
          </SelectContent>
        </Select>
      </div>

      <button
        type="button"
        className="flex items-center gap-1 text-sm text-purple-600 hover:text-purple-700 mt-1"
        onClick={() => setFieldSelectorOpen(true)}
      >
        <Plus className="w-3.5 h-3.5" />
        Add Custom Fields
      </button>
    </div>
  );
};

export default CustomFieldsSection;