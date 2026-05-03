import React, { useState } from "react";
import { UseFormReturn, useFieldArray } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Plus, Copy, Trash2, ArrowUp, ArrowDown, Image as ImageIcon,
  AlignLeft, Scale, Percent,
} from "lucide-react";
import { QuotationFormValues } from "../../schemas/quotation.schema";
import { useCurrencies } from "../../hooks/useQuotationQueries";
import ConfigureTaxModal from "../modals/ConfigureTaxModal";
import NumberFormatModal from "../modals/NumberFormatModal";
import CustomizeColumnsModal from "../modals/CustomizeColumnsModal";
import { Column, TaxConfig, NumberFormat } from "../../types/quotation.types";

interface ItemsTableProps {
  form: UseFormReturn<QuotationFormValues>;
}

const DEFAULT_COLUMNS: Column[] = [
  { id: "A1", code: "A1", name: "Item", type: "TEXT", isDefault: true },
  { id: "B1", code: "B1", name: "Batc...", type: "TEXT", isDefault: true },
  { id: "C1", code: "C1", name: "Expi...", type: "DATE", isDefault: true },
  { id: "D1", code: "D1", name: "Colu...", type: "TEXT", isDefault: false },
  { id: "E1", code: "E1", name: "hfhg...", type: "CURRENCY", isDefault: false },
  { id: "F1", code: "F1", name: "HSN...", type: "NUMBER", isDefault: true },
  { id: "G1", code: "G1", name: "GST ...", type: "NUMBER", isDefault: true },
  { id: "H1", code: "H1", name: "hhh ...", type: "NUMBER", isDefault: false },
  { id: "I1", code: "I1", name: "Qua...", type: "NUMBER", isDefault: true },
  { id: "J1", code: "J1", name: "Rate", type: "CURRENCY", isDefault: true },
  { id: "K1", code: "K1", name: "Amo...", type: "CURRENCY", isDefault: true },
  { id: "L1", code: "L1", name: "CGST", type: "CURRENCY", isDefault: true },
  { id: "M1", code: "M1", name: "SGST", type: "CURRENCY", isDefault: true },
  { id: "N1", code: "N1", name: "hhh ...", type: "NUMBER", isDefault: false },
  { id: "O1", code: "O1", name: "Total", type: "CURRENCY", isDefault: true },
];

const ItemsTable: React.FC<ItemsTableProps> = ({ form }) => {
  const [showTaxModal, setShowTaxModal] = useState(false);
  const [showFormatModal, setShowFormatModal] = useState(false);
  const [showColumnsModal, setShowColumnsModal] = useState(false);
  const [columns, setColumns] = useState<Column[]>(DEFAULT_COLUMNS);

  const { data: currencies = [] } = useCurrencies();

  const { fields: itemFields, append, remove, move } = useFieldArray({
    control: form.control,
    name: "items",
  });

  const addItem = () => {
    append({
      id: Date.now().toString(),
      quantity: 1,
      rate: 1,
      amount: 1,
      total: 1,
    });
  };

  const addGroup = () => {
    // Groups handled via separate state; items have groupId
    addItem();
  };

  const currency = form.watch("currency");

  return (
    <div className="space-y-3">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setShowTaxModal(true)}
          className="text-xs"
        >
          <Percent className="w-3 h-3 mr-1.5" />
          Configure GST
        </Button>

        <Select
          value={currency}
          onValueChange={(v) => form.setValue("currency", v)}
        >
          <SelectTrigger className="w-44 h-8 text-xs">
            <SelectValue placeholder="Select Currency" />
          </SelectTrigger>
          <SelectContent className="max-h-52">
            {currencies.length > 0
              ? currencies.map((c) => (
                  <SelectItem key={c.code} value={c.code}>
                    {c.name}({c.code}, {c.symbol})
                  </SelectItem>
                ))
              : [
                  { code: "INR", name: "Indian Rupee", symbol: "₹" },
                  { code: "USD", name: "US Dollar", symbol: "$" },
                  { code: "EUR", name: "Euro", symbol: "€" },
                  { code: "GBP", name: "British Pound", symbol: "£" },
                  { code: "AED", name: "UAE Dirham", symbol: "د.إ" },
                ].map((c) => (
                  <SelectItem key={c.code} value={c.code}>
                    {c.name}({c.code}, {c.symbol})
                  </SelectItem>
                ))}
          </SelectContent>
        </Select>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setShowFormatModal(true)}
          className="text-xs"
        >
          123 Number and Currency Format
        </Button>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setShowColumnsModal(true)}
          className="text-xs"
        >
          <Scale className="w-3 h-3 mr-1.5" />
          Edit Columns/Formulas
        </Button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <div className="min-w-max">
          {/* Header */}
          <div className="flex bg-purple-600 text-white text-xs rounded-t-lg">
            <div className="w-8 px-2 py-2.5 font-medium shrink-0" />
            {columns.map((col) => (
              <div
                key={col.id}
                className="px-2 py-2.5 font-medium truncate"
                style={{ width: col.name === "Item" ? 160 : col.name === "Total" ? 80 : 70 }}
              >
                {col.name}
              </div>
            ))}
            <div className="w-8 shrink-0" />
          </div>

          {/* Rows */}
          {itemFields.map((item, index) => (
            <div key={item.id} className="border-b">
              <div className="flex items-center hover:bg-gray-50 group">
                <div className="w-8 px-2 py-2 text-xs text-gray-500 shrink-0">
                  {index + 1}.
                </div>

                {/* Item name */}
                <div style={{ width: 160 }} className="px-1 py-1">
                  <div className="flex items-center gap-1">
                    <Input
                      {...form.register(`items.${index}.name`)}
                      placeholder="Item Name / SKU Id"
                      className="h-7 text-xs border-0 bg-transparent focus:bg-white focus:border"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 shrink-0"
                      onClick={() => {/* open item search */}}
                    >
                      <Plus className="w-3 h-3 text-gray-400" />
                    </Button>
                  </div>
                </div>

                {/* Batch Code */}
                <div style={{ width: 70 }} className="px-1">
                  <Input
                    {...form.register(`items.${index}.batchCode`)}
                    className="h-7 text-xs border-0 bg-transparent focus:bg-white focus:border"
                  />
                </div>

                {/* Expiry Date */}
                <div style={{ width: 70 }} className="px-1">
                  <Input
                    type="date"
                    className="h-7 text-xs border-0 bg-transparent focus:bg-white focus:border"
                  />
                </div>

                {/* Column 1 */}
                <div style={{ width: 70 }} className="px-1">
                  <Input
                    {...form.register(`items.${index}.column1`)}
                    className="h-7 text-xs border-0"
                  />
                </div>

                {/* hfhgchg */}
                <div style={{ width: 70 }} className="px-1 text-xs text-gray-500 text-center">
                  ₹,$
                </div>

                {/* HSN */}
                <div style={{ width: 70 }} className="px-1">
                  <Input
                    {...form.register(`items.${index}.hsnSac`, { valueAsNumber: true })}
                    type="number"
                    className="h-7 text-xs border-0"
                  />
                </div>

                {/* GST Rate */}
                <div style={{ width: 70 }} className="px-1 text-xs text-center text-gray-500">%</div>

                {/* Cust field */}
                <div style={{ width: 70 }} className="px-1 text-xs text-center text-gray-500">% 1</div>

                {/* Qty */}
                <div style={{ width: 70 }} className="px-1">
                  <Input
                    {...form.register(`items.${index}.quantity`, { valueAsNumber: true })}
                    type="number"
                    defaultValue={1}
                    className="h-7 text-xs border-0"
                  />
                </div>

                {/* Rate */}
                <div style={{ width: 70 }} className="px-1">
                  <Input
                    {...form.register(`items.${index}.rate`, { valueAsNumber: true })}
                    type="number"
                    defaultValue={1}
                    className="h-7 text-xs border-0"
                  />
                </div>

                {/* Amount */}
                <div style={{ width: 70 }} className="px-1 text-xs text-right text-gray-700">
                  ₹1.00
                </div>

                {/* CGST */}
                <div style={{ width: 70 }} className="px-1 text-xs text-right text-gray-500">
                  ₹0.00
                </div>

                {/* SGST */}
                <div style={{ width: 70 }} className="px-1 text-xs text-right text-gray-500">
                  ₹0.00
                </div>

                {/* hhh */}
                <div style={{ width: 70 }} className="px-1 text-xs text-right text-gray-500">
                  ₹0.00
                </div>

                {/* Total */}
                <div style={{ width: 80 }} className="px-1 text-xs text-right font-semibold text-gray-800">
                  ₹1.00
                </div>

                {/* Actions */}
                <div className="w-8 flex gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  {index > 0 && (
                    <button type="button" onClick={() => move(index, index - 1)}
                      className="text-gray-400 hover:text-gray-600">
                      <ArrowUp className="w-3 h-3" />
                    </button>
                  )}
                  <button type="button" onClick={() => remove(index)}
                    className="text-gray-400 hover:text-red-500">
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Sub-actions */}
              <div className="flex items-center gap-4 px-8 pb-2 text-xs">
                <button type="button" className="flex items-center gap-1 text-purple-500 hover:text-purple-700">
                  <Plus className="w-3 h-3" />
                  Add Description
                </button>
                <button type="button" className="flex items-center gap-1 text-purple-500 hover:text-purple-700">
                  <ImageIcon className="w-3 h-3" />
                  Add Image
                </button>
                <div className="flex items-center gap-2">
                  <button type="button" className="flex items-center gap-1 text-purple-500">
                    <Scale className="w-3 h-3" />
                    Add Unit
                  </button>
                  <Select defaultValue="Product">
                    <SelectTrigger className="h-6 text-xs w-24 border-0 bg-transparent">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Product">Product</SelectItem>
                      <SelectItem value="Service">Service</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select>
                    <SelectTrigger className="h-6 text-xs w-28 border-0 bg-transparent">
                      <SelectValue placeholder="Select Warehouse" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="default">Default Warehouse</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          ))}

          {/* Add buttons */}
          <div className="flex gap-3 mt-2">
            <button
              type="button"
              onClick={addItem}
              className="flex-1 flex items-center justify-center gap-1.5 border border-dashed border-gray-300 rounded-lg py-2.5 text-sm text-gray-500 hover:border-purple-400 hover:text-purple-600 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add New Line
            </button>
            <button
              type="button"
              onClick={addGroup}
              className="flex-1 flex items-center justify-center gap-1.5 border border-dashed border-orange-300 rounded-lg py-2.5 text-sm text-orange-500 hover:border-orange-400 hover:text-orange-600 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add New Group 🔥
            </button>
          </div>
        </div>
      </div>

      {/* Modals */}
      <ConfigureTaxModal
        open={showTaxModal}
        onClose={() => setShowTaxModal(false)}
        onSave={(config) => {
          form.setValue("taxConfig", config);
          setShowTaxModal(false);
        }}
        currentConfig={form.watch("taxConfig")}
      />

      <NumberFormatModal
        open={showFormatModal}
        onClose={() => setShowFormatModal(false)}
        onSave={() => setShowFormatModal(false)}
      />

      <CustomizeColumnsModal
        open={showColumnsModal}
        onClose={() => setShowColumnsModal(false)}
        onSave={(cols) => { setColumns(cols); setShowColumnsModal(false); }}
        currentColumns={columns}
      />
    </div>
  );
};

export default ItemsTable;