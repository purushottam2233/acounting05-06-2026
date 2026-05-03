import React from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Plus, GripVertical, Eye, EyeOff, Trash2, Sparkles } from "lucide-react";
import { Column } from "../../types/quotation.types";

interface CustomizeColumnsModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (columns: Column[]) => void;
  currentColumns: Column[];
}

const COLUMN_TYPES = ["TEXT", "NUMBER", "CURRENCY", "DATE", "PERCENTAGE"];

const DEFAULT_COLUMNS: Column[] = [
  { id: "A1", code: "A1", name: "Item", type: "TEXT", isDefault: true },
  { id: "B1", code: "B1", name: "Batch Code", type: "TEXT", isDefault: true },
  { id: "C1", code: "C1", name: "Expiry Date", type: "DATE", isDefault: true },
  { id: "D1", code: "D1", name: "Column 1", type: "TEXT", isDefault: false },
  { id: "E1", code: "E1", name: "hfhgchg", type: "CURRENCY", isDefault: false },
  { id: "F1", code: "F1", name: "HSN/SAC", type: "NUMBER", isDefault: true },
  { id: "G1", code: "G1", name: "GST Rate", type: "NUMBER", isDefault: true },
];

interface FormValues {
  columns: Column[];
}

const CustomizeColumnsModal: React.FC<CustomizeColumnsModalProps> = ({
  open, onClose, onSave, currentColumns,
}) => {
  const { register, control, handleSubmit, watch, setValue } = useForm<FormValues>({
    defaultValues: {
      columns: currentColumns.length ? currentColumns : DEFAULT_COLUMNS,
    },
  });

  const { fields, append, remove } = useFieldArray({ control, name: "columns" });

  const onSubmit = (values: FormValues) => {
    onSave(values.columns);
    onClose();
  };

  const handleReset = () => {
    setValue("columns", DEFAULT_COLUMNS);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            Customize Columns & Formulas
            <Sparkles className="w-4 h-4 text-yellow-500" />
          </DialogTitle>
        </DialogHeader>

        <p className="text-xs text-gray-500 -mt-2">
          Create/edit columns, customize formulas, make private columns visible to you, but not to
          clients, make hidden columns (hidden to both you & your clients)
        </p>

        {/* Upgrade Banner */}
        <div className="bg-pink-50 border border-pink-200 rounded-lg p-3 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-800">Need Advanced Formulas?</p>
            <p className="text-xs text-gray-500">
              Add custom calculations, formulae and custom fields in your columns.
            </p>
          </div>
          <Button size="sm" className="bg-pink-500 hover:bg-pink-600 text-white text-xs whitespace-nowrap">
            Talk to an expert now
          </Button>
        </div>

        <div className="flex justify-end">
          <Button
            type="button"
            onClick={() =>
              append({
                id: Date.now().toString(),
                code: `Z${fields.length}`,
                name: "",
                type: "TEXT",
                isDefault: false,
              })
            }
            variant="outline"
            size="sm"
            className="text-purple-600 border-purple-300"
          >
            <Plus className="w-3 h-3 mr-1" /> Add New Column
          </Button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Column headers */}
          <div className="grid grid-cols-12 gap-2 mb-2 px-1">
            <div className="col-span-1" />
            <div className="col-span-1 text-xs text-gray-400 font-medium">Code</div>
            <div className="col-span-5 text-xs text-gray-400 font-medium">Column Name</div>
            <div className="col-span-4 text-xs text-gray-400 font-medium">Column Type</div>
            <div className="col-span-1" />
          </div>

          <div className="space-y-3">
            {fields.map((field, index) => {
              const col = watch(`columns.${index}`);
              return (
                <div key={field.id} className="space-y-1">
                  <div className="grid grid-cols-12 gap-2 items-center">
                    <div className="col-span-1 flex justify-center">
                      <GripVertical className="w-4 h-4 text-gray-300 cursor-grab" />
                    </div>
                    <div className="col-span-1">
                      <span className="text-xs font-mono text-gray-500">{col.code}</span>
                    </div>
                    <div className="col-span-5">
                      <Input
                        {...register(`columns.${index}.name`)}
                        className="text-sm h-8"
                        readOnly={col.isDefault && index < 3}
                      />
                    </div>
                    <div className="col-span-4">
                      <Select
                        value={col.type}
                        onValueChange={(v) =>
                          setValue(`columns.${index}.type`, v as Column["type"])
                        }
                        disabled={col.isDefault && index < 3}
                      >
                        <SelectTrigger className="h-8 text-sm">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {COLUMN_TYPES.map((t) => (
                            <SelectItem key={t} value={t}>{t}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="col-span-1 flex gap-1">
                      <button type="button" className="text-gray-400 hover:text-gray-600">
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      {!col.isDefault && (
                        <button
                          type="button"
                          onClick={() => remove(index)}
                          className="text-gray-400 hover:text-red-500"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                  {!col.isDefault && (
                    <div className="ml-7">
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <Checkbox
                          className="w-3.5 h-3.5 data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600"
                          checked={col.isPrivate}
                          onCheckedChange={(c) =>
                            setValue(`columns.${index}.isPrivate`, !!c)
                          }
                        />
                        <span className="text-xs text-gray-500">Make private?</span>
                        <span className="text-xs text-gray-300 ml-1">ℹ</span>
                      </label>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <DialogFooter className="mt-6 gap-2">
            <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
            <Button type="button" variant="outline" onClick={handleReset}>
              Reset to Default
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

export default CustomizeColumnsModal;