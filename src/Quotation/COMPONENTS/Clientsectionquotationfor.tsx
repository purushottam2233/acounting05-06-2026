import React, { useState } from "react";
import { UseFormReturn } from "react-hook-form";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { QuotationFormValues } from "../../schemas/quotation.schema";
import { useClients } from "../../hooks/useQuotationQueries";
import AddClientModal from "../modals/AddClientModal";
import { Client } from "../../types/quotation.types";

interface ClientSectionProps {
  form: UseFormReturn<QuotationFormValues>;
}

const ClientSection: React.FC<ClientSectionProps> = ({ form }) => {
  const [showModal, setShowModal] = useState(false);
  const { data: clients = [] } = useClients();

  const selectedClientId = form.watch("clientId");
  const selectedClient = clients.find((c) => c.id === selectedClientId);

  return (
    <div className="bg-white border rounded-xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <h3 className="text-sm font-semibold text-gray-800 underline decoration-dashed">
          Quotation For
        </h3>
        <span className="text-xs text-gray-400">Client's Details</span>
      </div>

      <Select
        value={selectedClientId || ""}
        onValueChange={(v) => form.setValue("clientId", v)}
      >
        <SelectTrigger>
          <SelectValue placeholder="Select a Client" />
        </SelectTrigger>
        <SelectContent>
          {clients.map((c) => (
            <SelectItem key={c.id} value={c.id}>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-blue-100 rounded text-blue-700 text-xs flex items-center justify-center font-semibold">
                  {c.businessName[0]}
                </div>
                {c.businessName}
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {!selectedClient && (
        <div className="mt-4 border rounded-lg p-4 text-center space-y-3">
          <p className="text-sm text-gray-500">Select Client/Business from the list</p>
          <p className="text-sm text-gray-400">OR</p>
          <Button
            type="button"
            className="bg-purple-600 hover:bg-purple-700 text-white"
            onClick={() => setShowModal(true)}
          >
            <Plus className="w-4 h-4 mr-1" />
            Add New Client
          </Button>
        </div>
      )}

      {selectedClient && (
        <div className="mt-3 p-3 border rounded-lg text-sm">
          <div className="grid grid-cols-[80px_1fr] gap-1 text-xs text-gray-600">
            <span className="font-medium">Business</span>
            <span>{selectedClient.businessName}</span>
            <span className="font-medium">Country</span>
            <span>{selectedClient.country}</span>
          </div>
        </div>
      )}

      <AddClientModal
        open={showModal}
        onClose={() => setShowModal(false)}
        onSave={(client) => {
          form.setValue("clientId", client.id);
          setShowModal(false);
        }}
      />
    </div>
  );
};

export default ClientSection;