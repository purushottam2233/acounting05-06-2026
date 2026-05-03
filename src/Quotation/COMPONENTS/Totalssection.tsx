import React, { useState } from "react";
import { UseFormReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Eye, ChevronDown, Plus, X, Tag, SquarePlus } from "lucide-react";
import { QuotationFormValues } from "../../schemas/quotation.schema";

interface TotalsSectionProps {
  form: UseFormReturn<QuotationFormValues>;
}

const TotalsSection: React.FC<TotalsSectionProps> = ({ form }) => {
  const [showDiscounts, setShowDiscounts] = useState(false);
  const [showCharges, setShowCharges] = useState(false);
  const [discounts, setDiscounts] = useState<{ id: string; label: string; value: number; type: "%" | "₹" }[]>([]);
  const [charges, setCharges] = useState<{ id: string; label: string; value: number }[]>([]);

  // Mock totals
  const amount = 2.00;
  const sgst = 0.00;
  const cgst = 0.00;
  const hhh = 0.00;
  const total = amount + sgst + cgst + hhh;

  const summarise = form.watch("summariseTotalQuantity");

  return (
    <div className="flex flex-col items-end">
      <div className="w-80 space-y-2">
        {/* Header */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold">Show Total in PDF</span>
          <button type="button" className="text-gray-400 hover:text-gray-600">
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* Rows */}
        {[
          { label: "Amount", value: amount },
          { label: "SGST", value: sgst },
          { label: "CGST", value: cgst },
          { label: "hhh", value: hhh },
        ].map((row) => (
          <div key={row.label} className="flex items-center justify-between text-sm">
            <span className="text-gray-600">{row.label}</span>
            <span className="text-gray-800 font-medium">₹{row.value.toFixed(2)}</span>
          </div>
        ))}

        {/* Discounts */}
        <div className="border-t pt-2">
          <button
            type="button"
            className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-purple-600"
            onClick={() => setShowDiscounts((s) => !s)}
          >
            <Tag className="w-3.5 h-3.5" />
            Add Discounts
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showDiscounts ? "rotate-180" : ""}`} />
          </button>

          {showDiscounts && (
            <div className="mt-2 space-y-2">
              {discounts.map((d, i) => (
                <div key={d.id} className="flex items-center gap-2">
                  <Input
                    value={d.label}
                    onChange={(e) => {
                      const updated = [...discounts];
                      updated[i].label = e.target.value;
                      setDiscounts(updated);
                    }}
                    placeholder="Discount label"
                    className="flex-1 h-7 text-xs"
                  />
                  <Input
                    type="number"
                    value={d.value}
                    className="w-20 h-7 text-xs"
                  />
                  <select
                    className="h-7 border rounded text-xs px-1"
                    value={d.type}
                    onChange={(e) => {
                      const updated = [...discounts];
                      updated[i].type = e.target.value as "%" | "₹";
                      setDiscounts(updated);
                    }}
                  >
                    <option value="%">%</option>
                    <option value="₹">₹</option>
                  </select>
                  <button type="button" onClick={() => setDiscounts(discounts.filter((_, j) => j !== i))}>
                    <X className="w-3.5 h-3.5 text-gray-400" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="flex items-center gap-1 text-xs text-purple-600"
                onClick={() =>
                  setDiscounts([...discounts, { id: Date.now().toString(), label: "", value: 0, type: "%" }])
                }
              >
                <Plus className="w-3 h-3" />
                Add discount line
              </button>
            </div>
          )}
        </div>

        {/* Additional Charges */}
        <div>
          <button
            type="button"
            className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-purple-600"
            onClick={() => setShowCharges((s) => !s)}
          >
            <SquarePlus className="w-3.5 h-3.5" />
            Add Additional Charges
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showCharges ? "rotate-180" : ""}`} />
          </button>

          {showCharges && (
            <div className="mt-2 space-y-2">
              {charges.map((c, i) => (
                <div key={c.id} className="flex items-center gap-2">
                  <Input
                    value={c.label}
                    placeholder="Charge label"
                    className="flex-1 h-7 text-xs"
                  />
                  <Input type="number" value={c.value} className="w-24 h-7 text-xs" />
                  <button type="button" onClick={() => setCharges(charges.filter((_, j) => j !== i))}>
                    <X className="w-3.5 h-3.5 text-gray-400" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="flex items-center gap-1 text-xs text-purple-600"
                onClick={() =>
                  setCharges([...charges, { id: Date.now().toString(), label: "", value: 0 }])
                }
              >
                <Plus className="w-3 h-3" />
                Add charge line
              </button>
            </div>
          )}
        </div>

        {/* Summarise Total Quantity */}
        <label className="flex items-center gap-2 cursor-pointer">
          <Checkbox
            checked={summarise}
            onCheckedChange={(c) => form.setValue("summariseTotalQuantity", !!c)}
            className="data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600"
          />
          <span className="text-sm text-gray-600">Summarise Total Quantity</span>
        </label>

        {/* Total */}
        <div className="border-t pt-3 flex items-center justify-between">
          <div>
            <span className="font-bold text-base">Total</span>
            <span className="text-xs text-gray-500 ml-1">(INR)</span>
          </div>
          <span className="font-bold text-base">₹{total.toFixed(2)}</span>
        </div>

        {/* Add Custom Fields */}
        <button type="button" className="flex items-center gap-1 text-sm text-purple-600 hover:text-purple-700">
          <Plus className="w-3.5 h-3.5" />
          Add Custom Fields
        </button>

        {/* Total in Words */}
        <div className="border rounded-lg p-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm font-semibold">Show Total In Words</span>
            <button type="button" className="text-gray-400 hover:text-gray-600 text-xs">👁</button>
          </div>
          <p className="text-xs text-gray-500 italic">Total (in words)</p>
          <p className="text-xs text-gray-400">Two Rupees Only</p>
        </div>
      </div>
    </div>
  );
};

export default TotalsSection;