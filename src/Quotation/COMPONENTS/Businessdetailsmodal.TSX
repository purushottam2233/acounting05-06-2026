import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { ChevronDown, ChevronUp } from "lucide-react";
import { businessSchema, BusinessFormValues } from "../../schemas/quotation.schema";
import { useCountries, useCreateBusiness } from "../../hooks/useQuotationQueries";
import { Business } from "../../types/quotation.types";

interface BusinessDetailsModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (business: Business) => void;
  existingBusiness?: Business;
}

interface SectionState {
  basic: boolean;
  tax: boolean;
  address: boolean;
  additional: boolean;
}

const BusinessDetailsModal: React.FC<BusinessDetailsModalProps> = ({
  open, onClose, onSave, existingBusiness,
}) => {
  const [sections, setSections] = useState<SectionState>({
    basic: true,
    tax: false,
    address: false,
    additional: false,
  });

  const { data: countries = [] } = useCountries();
  const { mutate: createBusiness, isPending } = useCreateBusiness();

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<BusinessFormValues>({
    resolver: zodResolver(businessSchema),
    defaultValues: {
      name: existingBusiness?.name ?? "",
      country: existingBusiness?.country ?? "India",
      city: existingBusiness?.city ?? "",
      updateFutureOnly: true,
      updatePreviousAndFuture: false,
    },
  });

  const toggleSection = (section: keyof SectionState) =>
    setSections((prev) => ({ ...prev, [section]: !prev[section] }));

  const onSubmit = (values: BusinessFormValues) => {
    createBusiness(
      { name: values.name, country: values.country, city: values.city },
      {
        onSuccess: (business) => {
          onSave(business);
          onClose();
        },
      }
    );
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Business details</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-0">
          {/* Basic Information */}
          <div className="border-b">
            <button
              type="button"
              className="w-full flex items-center justify-between py-3 text-left"
              onClick={() => toggleSection("basic")}
            >
              <span className="font-semibold text-sm">Basic Information</span>
              {sections.basic ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            {sections.basic && (
              <div className="pb-4 space-y-4">
                <div>
                  <Label className="text-xs text-gray-600 mb-1 block">
                    Vendor's Business Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    {...register("name")}
                    placeholder="Business Name"
                    className={errors.name ? "border-red-400" : ""}
                  />
                  {errors.name && (
                    <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-xs text-gray-600 mb-1 block">
                      Select Country <span className="text-red-500">*</span>
                    </Label>
                    <Select
                      defaultValue={existingBusiness?.country || "India"}
                      onValueChange={(v) => setValue("country", v)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select Country" />
                      </SelectTrigger>
                      <SelectContent>
                        {countries.map((c) => (
                          <SelectItem key={c.code} value={c.name}>{c.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-xs text-gray-600 mb-1 block">City/Town</Label>
                    <Input {...register("city")} placeholder="City/Town Name" />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Tax Information */}
          <div className="border-b">
            <button
              type="button"
              className="w-full flex items-center justify-between py-3 text-left"
              onClick={() => toggleSection("tax")}
            >
              <span className="font-semibold text-sm">Tax Information</span>
              <span className="text-xs text-gray-400 mr-2">(optional)</span>
              {sections.tax ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            {sections.tax && (
              <div className="pb-4 space-y-3">
                <div>
                  <Label className="text-xs text-gray-600 mb-1 block">GSTIN</Label>
                  <Input placeholder="Enter GSTIN" />
                </div>
                <div>
                  <Label className="text-xs text-gray-600 mb-1 block">PAN</Label>
                  <Input placeholder="Enter PAN" />
                </div>
              </div>
            )}
          </div>

          {/* Address */}
          <div className="border-b">
            <button
              type="button"
              className="w-full flex items-center justify-between py-3 text-left"
              onClick={() => toggleSection("address")}
            >
              <span className="font-semibold text-sm">Address</span>
              <span className="text-xs text-gray-400 mr-2">(optional)</span>
              {sections.address ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            {sections.address && (
              <div className="pb-4 space-y-3">
                <Input placeholder="Street Address" />
                <div className="grid grid-cols-2 gap-3">
                  <Input placeholder="City" />
                  <Input placeholder="Postal Code" />
                </div>
                <Input placeholder="State" />
              </div>
            )}
          </div>

          {/* Additional Details */}
          <div className="border-b">
            <button
              type="button"
              className="w-full flex items-center justify-between py-3 text-left"
              onClick={() => toggleSection("additional")}
            >
              <span className="font-semibold text-sm">Additional Details</span>
              <span className="text-xs text-gray-400 mr-2">(optional)</span>
              {sections.additional ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            {sections.additional && (
              <div className="pb-4 space-y-2">
                <Input placeholder="Website" />
                <Input placeholder="Email" />
              </div>
            )}
          </div>

          {/* Update options */}
          <div className="py-4 space-y-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <Checkbox
                checked={watch("updatePreviousAndFuture")}
                onCheckedChange={(c) => setValue("updatePreviousAndFuture", !!c)}
                className="data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600"
              />
              <span className="text-sm text-gray-700">
                Update changes for Previous and Future documents.
              </span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <Checkbox
                checked={watch("updateFutureOnly")}
                onCheckedChange={(c) => setValue("updateFutureOnly", !!c)}
                className="data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600"
              />
              <span className="text-sm text-gray-700">
                Only update for Future documents
              </span>
            </label>
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              type="submit"
              className="bg-purple-600 hover:bg-purple-700 text-white"
              disabled={isPending}
            >
              {isPending ? "Saving..." : "Save"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default BusinessDetailsModal;