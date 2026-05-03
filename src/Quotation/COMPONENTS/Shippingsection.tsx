import React from "react";
import { UseFormReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Plus } from "lucide-react";
import { QuotationFormValues } from "../../schemas/quotation.schema";
import { useWarehouses } from "../../hooks/useQuotationQueries";

interface ShippingSectionProps {
  form: UseFormReturn<QuotationFormValues>;
}

const ShippingSection: React.FC<ShippingSectionProps> = ({ form }) => {
  const hasShipping = form.watch("hasShipping");
  const { data: warehouses = [] } = useWarehouses();

  return (
    <div className="space-y-4">
      {/* Toggle */}
      <label className="flex items-center gap-2 cursor-pointer">
        <Checkbox
          checked={hasShipping}
          onCheckedChange={(c) => form.setValue("hasShipping", !!c)}
          className="data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600"
        />
        <span className="text-sm font-medium text-gray-700">Add Shipping Details</span>
      </label>

      {hasShipping && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            {/* Shipped From */}
            <div className="space-y-3">
              <h4 className="text-sm font-semibold underline decoration-dashed">Shipped From</h4>
              <Select>
                <SelectTrigger className="text-sm">
                  <SelectValue placeholder="Select Warehouse" />
                </SelectTrigger>
                <SelectContent>
                  {warehouses.map((w) => (
                    <SelectItem key={w.id} value={w.id}>{w.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <label className="flex items-center gap-2 cursor-pointer">
                <Checkbox className="data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600" />
                <span className="text-xs text-gray-600">Same as your business address</span>
              </label>
              <div className="space-y-2">
                <Input
                  {...form.register("shippedFrom.businessName")}
                  placeholder="Business / Freelancer Name"
                  className="text-sm"
                />
                <Select onValueChange={(v) => form.setValue("shippedFrom.country", v)}>
                  <SelectTrigger className="text-sm">
                    <SelectValue placeholder="Select Country" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="India">India</SelectItem>
                    <SelectItem value="US">United States</SelectItem>
                  </SelectContent>
                </Select>
                <Input
                  {...form.register("shippedFrom.address")}
                  placeholder="Address (optional)"
                  className="text-sm"
                />
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    {...form.register("shippedFrom.city")}
                    placeholder="City (optional)"
                    className="text-sm"
                  />
                  <Input
                    {...form.register("shippedFrom.postalCode")}
                    placeholder="Postal Code / ZIP Code"
                    className="text-sm"
                  />
                </div>
                <Input
                  {...form.register("shippedFrom.state")}
                  placeholder="State (optional)"
                  className="text-sm"
                />
                <button type="button" className="flex items-center gap-1 text-xs text-purple-600">
                  <Plus className="w-3 h-3" />
                  Add More Fields
                </button>
              </div>
            </div>

            {/* Shipped To */}
            <div className="space-y-3">
              <h4 className="text-sm font-semibold underline decoration-dashed">Shipped To</h4>
              <Select>
                <SelectTrigger className="text-sm">
                  <SelectValue placeholder="Select a Shipping Address" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="client">Client's Address</SelectItem>
                  <SelectItem value="custom">Custom Address</SelectItem>
                </SelectContent>
              </Select>
              <label className="flex items-center gap-2 cursor-pointer">
                <Checkbox className="data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600" />
                <span className="text-xs text-gray-600">Same as client's address</span>
              </label>
              <div className="space-y-2">
                <Input
                  {...form.register("shippedTo.businessName")}
                  placeholder="Client's business name"
                  className="text-sm"
                />
                <Select onValueChange={(v) => form.setValue("shippedTo.country", v)}>
                  <SelectTrigger className="text-sm">
                    <SelectValue placeholder="Select Country" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="India">India</SelectItem>
                    <SelectItem value="US">United States</SelectItem>
                  </SelectContent>
                </Select>
                <Input
                  {...form.register("shippedTo.address")}
                  placeholder="Address (optional)"
                  className="text-sm"
                />
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    {...form.register("shippedTo.city")}
                    placeholder="City (optional)"
                    className="text-sm"
                  />
                  <Input
                    {...form.register("shippedTo.postalCode")}
                    placeholder="Postal Code / ZIP Code"
                    className="text-sm"
                  />
                </div>
                <Input
                  {...form.register("shippedTo.state")}
                  placeholder="State (optional)"
                  className="text-sm"
                />
                <label className="flex items-center gap-2 cursor-pointer">
                  <Checkbox className="data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600" />
                  <span className="text-xs text-gray-600">Save to client details</span>
                </label>
                <button type="button" className="flex items-center gap-1 text-xs text-purple-600">
                  <Plus className="w-3 h-3" />
                  Add More Fields
                </button>
              </div>
            </div>
          </div>

          {/* Transport Details */}
          <div className="border-t pt-4">
            <h4 className="text-sm font-semibold mb-4">Transport Details</h4>
            <div className="space-y-3">
              <div>
                <Label className="text-xs text-gray-500 mb-1 block">Transporter Details</Label>
                <Select>
                  <SelectTrigger className="text-sm">
                    <SelectValue placeholder="Select Transporter" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">None</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs text-gray-500 mb-1 block">Distance (in Km)</Label>
                <Input
                  {...form.register("transport.distance", { valueAsNumber: true })}
                  type="number"
                  className="text-sm"
                />
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-blue-500 hover:underline mt-1 inline-block"
                >
                  Calculate distance here ↗
                </a>
              </div>

              <div>
                <Label className="text-xs text-gray-500 mb-1 block">Mode of Transport</Label>
                <Select onValueChange={(v) => form.setValue("transport.modeOfTransport", v)}>
                  <SelectTrigger className="text-sm">
                    <SelectValue placeholder="Select..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="road">Road</SelectItem>
                    <SelectItem value="rail">Rail</SelectItem>
                    <SelectItem value="air">Air</SelectItem>
                    <SelectItem value="ship">Ship</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs text-gray-500 mb-1 block underline decoration-dashed cursor-help">
                    Challan Number
                  </Label>
                  <Input
                    {...form.register("transport.challanNumber")}
                    placeholder="Transport Doc Number (optional)"
                    className="text-sm"
                  />
                </div>
                <div>
                  <Label className="text-xs text-gray-500 mb-1 block underline decoration-dashed cursor-help">
                    Challan Date
                  </Label>
                  <Input
                    type="date"
                    className="text-sm"
                    onChange={(e) =>
                      form.setValue("transport.challanDate", new Date(e.target.value))
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs text-gray-500 mb-1 block">Vehicle Type</Label>
                  <Select onValueChange={(v) => form.setValue("transport.vehicleType", v)}>
                    <SelectTrigger className="text-sm">
                      <SelectValue placeholder="Select..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="regular">Regular</SelectItem>
                      <SelectItem value="over_dimensional_cargo">Over Dimensional Cargo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-xs text-gray-500 mb-1 block">Vehicle Number</Label>
                  <Input
                    {...form.register("transport.vehicleNumber")}
                    placeholder="Vehicle Number (optional)"
                    className="text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs text-gray-500 mb-1 block">Transaction Type</Label>
                  <Select onValueChange={(v) => form.setValue("transport.transactionType", v)}>
                    <SelectTrigger className="text-sm">
                      <SelectValue placeholder="Select..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="supply">Supply</SelectItem>
                      <SelectItem value="export">Export</SelectItem>
                      <SelectItem value="jobwork">Job Work</SelectItem>
                      <SelectItem value="sez">SEZ</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-xs text-gray-500 mb-1 block">Sub Supply Type</Label>
                  <Select onValueChange={(v) => form.setValue("transport.subSupplyType", v)}>
                    <SelectTrigger className="text-sm">
                      <SelectValue placeholder="Select..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="supply">Supply</SelectItem>
                      <SelectItem value="import">Import</SelectItem>
                      <SelectItem value="export">Export</SelectItem>
                      <SelectItem value="jobwork">Job Work</SelectItem>
                      <SelectItem value="recipient_not_known">Recipient Not Known</SelectItem>
                      <SelectItem value="others">Others</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShippingSection;