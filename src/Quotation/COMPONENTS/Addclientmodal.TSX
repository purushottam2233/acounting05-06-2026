import React, { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { ChevronDown, ChevronUp, Plus, Upload } from "lucide-react";
import { clientSchema, ClientFormValues } from "../../schemas/quotation.schema";
import { useCountries, useIndustries, useCreateClient } from "../../hooks/useQuotationQueries";
import { Client } from "../../types/quotation.types";
import ImageCropModal from "./ImageCropModal";

interface AddClientModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (client: Client) => void;
}

const AddClientModal: React.FC<AddClientModalProps> = ({ open, onClose, onSave }) => {
  const [sections, setSections] = useState({
    basic: true,
    tax: false,
    address: false,
    contacts: false,
    additional: false,
    account: false,
  });
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [showCropModal, setShowCropModal] = useState(false);
  const [contactCount, setContactCount] = useState(0);

  const { data: countries = [] } = useCountries();
  const { data: industries = [] } = useIndustries();
  const { mutate: createClient, isPending } = useCreateClient();

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<ClientFormValues>({
    resolver: zodResolver(clientSchema),
    defaultValues: { country: "India" },
  });

  const toggle = (s: keyof typeof sections) =>
    setSections((prev) => ({ ...prev, [s]: !prev[s] }));

  const onSubmit = (values: ClientFormValues) => {
    createClient(
      {
        businessName: values.businessName,
        country: values.country,
        city: values.city,
        industry: values.industry,
        logo: logoPreview || undefined,
      },
      {
        onSuccess: (client) => {
          onSave(client);
          onClose();
        },
      }
    );
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onClose}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Client</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-0">
            {/* Basic Information */}
            <div className="border-b">
              <button
                type="button"
                className="w-full flex items-center justify-between py-3"
                onClick={() => toggle("basic")}
              >
                <span className="font-semibold text-sm">Basic Information</span>
                {sections.basic ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              {sections.basic && (
                <div className="pb-4 space-y-4">
                  {/* Logo Upload */}
                  <div
                    className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
                      logoPreview ? "border-purple-300 bg-purple-50" : "border-gray-300 hover:border-purple-400"
                    }`}
                    onClick={() => setShowCropModal(true)}
                  >
                    {logoPreview ? (
                      <div className="flex flex-col items-center gap-2">
                        <img
                          src={logoPreview}
                          alt="Logo preview"
                          className="h-20 w-20 object-contain rounded"
                        />
                        <p className="text-xs text-purple-600 font-medium">Click to change</p>
                      </div>
                    ) : (
                      <>
                        <Plus className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm font-medium text-gray-600">Upload Logo</p>
                        <p className="text-xs text-gray-400">
                          JPG or PNG · Dimensions 1080×1080px · up to 20MB
                        </p>
                      </>
                    )}
                  </div>

                  {/* Business Name + Industry */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-xs text-gray-600 mb-1 block">
                        Business Name <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        {...register("businessName")}
                        placeholder="Business Name (Required)"
                        className={errors.businessName ? "border-red-400" : ""}
                      />
                      {errors.businessName && (
                        <p className="text-xs text-red-500 mt-0.5">{errors.businessName.message}</p>
                      )}
                    </div>
                    <div>
                      <Label className="text-xs text-gray-600 mb-1 block">Client Industry</Label>
                      <Select onValueChange={(v) => setValue("industry", v)}>
                        <SelectTrigger>
                          <SelectValue placeholder="-Select an Industry-" />
                        </SelectTrigger>
                        <SelectContent>
                          {industries.map((ind) => (
                            <SelectItem key={ind} value={ind}>{ind}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-xs text-gray-600 mb-1 block">
                        Select Country <span className="text-red-500">*</span>
                      </Label>
                      <Select
                        defaultValue="India"
                        onValueChange={(v) => setValue("country", v)}
                      >
                        <SelectTrigger>
                          <SelectValue />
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
            <CollapsibleSection
              label="Tax Information"
              optional
              open={sections.tax}
              onToggle={() => toggle("tax")}
            >
              <div className="space-y-3 pb-4">
                <Input placeholder="GSTIN" />
                <Input placeholder="PAN" />
              </div>
            </CollapsibleSection>

            {/* Address */}
            <CollapsibleSection
              label="Address"
              optional
              open={sections.address}
              onToggle={() => toggle("address")}
            >
              <div className="space-y-3 pb-4">
                <Input placeholder="Address Line 1" />
                <div className="grid grid-cols-2 gap-3">
                  <Input placeholder="City" />
                  <Input placeholder="Postal Code" />
                </div>
                <Input placeholder="State" />
              </div>
            </CollapsibleSection>

            {/* Linked Contacts */}
            <div className="border-b">
              <button
                type="button"
                className="w-full flex items-center justify-between py-3"
                onClick={() => toggle("contacts")}
              >
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm">Linked Contacts</span>
                  <Badge variant="secondary" className="text-xs px-1.5 py-0">
                    {contactCount}
                  </Badge>
                </div>
                {sections.contacts ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {sections.contacts && (
                <div className="pb-4">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setContactCount((c) => c + 1)}
                    className="text-purple-600 border-purple-300"
                  >
                    <Plus className="w-3 h-3 mr-1" /> Add Contact
                  </Button>
                </div>
              )}
            </div>

            {/* Additional Details */}
            <CollapsibleSection
              label="Additional Details"
              optional
              open={sections.additional}
              onToggle={() => toggle("additional")}
            >
              <div className="space-y-3 pb-4">
                <Input placeholder="Website" />
                <Input placeholder="Notes" />
              </div>
            </CollapsibleSection>

            {/* Account Details */}
            <CollapsibleSection
              label="Account Details"
              optional
              open={sections.account}
              onToggle={() => toggle("account")}
            >
              <div className="space-y-3 pb-4">
                <Input placeholder="Bank Name" />
                <Input placeholder="Account Number" />
                <Input placeholder="IFSC Code" />
              </div>
            </CollapsibleSection>

            <div className="pt-4">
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

      <ImageCropModal
        open={showCropModal}
        onClose={() => setShowCropModal(false)}
        onSave={(url) => { setLogoPreview(url); setShowCropModal(false); }}
        title="Upload Client Logo"
      />
    </>
  );
};

// ── Reusable collapsible section ─────────────────────────────
interface CollapsibleSectionProps {
  label: string;
  optional?: boolean;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

const CollapsibleSection: React.FC<CollapsibleSectionProps> = ({
  label, optional, open, onToggle, children,
}) => (
  <div className="border-b">
    <button
      type="button"
      className="w-full flex items-center justify-between py-3"
      onClick={onToggle}
    >
      <div className="flex items-center gap-1">
        <span className="font-semibold text-sm">{label}</span>
        {optional && <span className="text-xs text-gray-400">(optional)</span>}
      </div>
      {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
    </button>
    {open && children}
  </div>
);

export default AddClientModal;