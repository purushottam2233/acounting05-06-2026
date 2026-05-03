import React, { useState } from "react";
import { UseFormReturn } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Pencil, Plus } from "lucide-react";
import { QuotationFormValues } from "../../schemas/quotation.schema";
import { useBusinesses } from "../../hooks/useQuotationQueries";
import BusinessDetailsModal from "../modals/BusinessDetailsModal";
import { Business } from "../../types/quotation.types";

interface YourDetailsSectionProps {
  form: UseFormReturn<QuotationFormValues>;
}

const YourDetailsSection: React.FC<YourDetailsSectionProps> = ({ form }) => {
  const [showModal, setShowModal] = useState(false);
  const [editingBusiness, setEditingBusiness] = useState<Business | undefined>();
  const { data: businesses = [], isLoading } = useBusinesses();

  const selectedBusinessId = form.watch("businessId");
  const selectedBusiness = businesses.find((b) => b.id === selectedBusinessId);

  return (
    <div className="bg-white border rounded-xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <h3 className="text-sm font-semibold text-gray-800 underline decoration-dashed">
          Billb,jhhgjkkj
        </h3>
        <span className="text-xs text-gray-400">Your Details</span>
      </div>

      <div className="relative">
        <Select
          value={selectedBusinessId || ""}
          onValueChange={(v) => form.setValue("businessId", v)}
        >
          <SelectTrigger className="w-full">
            {selectedBusiness ? (
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-purple-600 rounded text-white text-xs flex items-center justify-center font-semibold">
                  {selectedBusiness.name[0]}
                </div>
                <span className="text-sm">{selectedBusiness.name}</span>
              </div>
            ) : (
              <SelectValue placeholder="Select a business" />
            )}
          </SelectTrigger>
          <SelectContent>
            {businesses.map((b) => (
              <SelectItem key={b.id} value={b.id}>
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 bg-purple-600 rounded text-white text-xs flex items-center justify-center font-semibold">
                    {b.name[0]}
                  </div>
                  {b.name}
                </div>
              </SelectItem>
            ))}
            <div className="border-t mt-1 pt-1">
              <button
                type="button"
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-purple-600 hover:bg-purple-50 rounded"
                onClick={() => {
                  setEditingBusiness(undefined);
                  setShowModal(true);
                }}
              >
                <Plus className="w-3.5 h-3.5" />
                Add New Business
              </button>
            </div>
          </SelectContent>
        </Select>
      </div>

      {/* Business Preview Card */}
      {selectedBusiness && (
        <div className="mt-3 p-3 border rounded-lg text-sm">
          <div className="flex items-start justify-between">
            <div>
              <div className="grid grid-cols-[80px_1fr] gap-1 text-xs text-gray-600">
                <span className="font-medium">Business Name</span>
                <span>{selectedBusiness.name}</span>
                <span className="font-medium">Address</span>
                <span>{selectedBusiness.country}</span>
              </div>
            </div>
            <button
              type="button"
              className="flex items-center gap-1 text-xs text-purple-600 hover:text-purple-700"
              onClick={() => {
                setEditingBusiness(selectedBusiness);
                setShowModal(true);
              }}
            >
              <Pencil className="w-3 h-3" />
              Edit
            </button>
          </div>
        </div>
      )}

      <BusinessDetailsModal
        open={showModal}
        onClose={() => setShowModal(false)}
        existingBusiness={editingBusiness}
        onSave={(business) => {
          form.setValue("businessId", business.id);
          setShowModal(false);
        }}
      />
    </div>
  );
};

export default YourDetailsSection;