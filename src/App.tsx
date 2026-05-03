import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import BusinessLogoUpload from "./Quotation/COMPONENTS/Businesslogoupload";
import StepIndicator from "./Quotation/COMPONENTS/Stepindicator";
import CustomFieldsSection from "./Quotation/COMPONENTS/Customfieldssection";
import YourDetailsSection from "./Quotation/COMPONENTS/Yourdetailbussinessssection";
import ClientSection from "./Quotation/COMPONENTS/Clientsectionquotationfor";
import ShippingSection from "./Quotation/COMPONENTS/Shippingsection";
import ItemsTable from "./Quotation/COMPONENTS/Itemstable";
import TotalsSection from "./Quotation/COMPONENTS/Totalssection";
import SignatureSection from "./Quotation/COMPONENTS/Signaturesection";
import type { QuotationFormValues } from "./Quotation/schemas/quotation.schema";
import "./App.css";

const DEFAULT_QUOTE: QuotationFormValues = {
  title: "New Quotation",
  quotationNumber: "QUO-001",
  quotationDate: new Date(),
  expiryDate: undefined,
  customFields: [],
  businessLogo: "",
  businessId: "",
  clientId: "",
  hasShipping: false,
  shippedFrom: {},
  shippedTo: {},
  transport: undefined,
  currency: "INR",
  taxConfig: {
    taxType: "GST (India)",
    placeOfSupply: "Other Territory",
    gstType: "CGST_SGST",
    cesses: [{ id: "cess-1", name: "CESS", applyInInvoice: true }],
    isReverseChargeApplicable: false,
  },
  items: [],
  discounts: [],
  additionalCharges: [],
  summariseTotalQuantity: false,
  showTotalInWords: false,
  termsGroups: [],
  contactEmail: "",
  contactPhone: "",
  additionalNotes: "",
  advancedOptions: {
    hsnColumnView: "default",
    displayUnit: "merge_with_name",
    taxSummaryInInvoice: "invoice_summary",
    hidePlaceOfSupply: false,
    showHsnSummary: false,
    addOriginalImages: false,
    showThumbnailsSeparate: false,
    showDescriptionFullWidth: false,
    hideSubtotalForGroups: false,
    showSku: false,
    showSerialNumbers: false,
    displayBatchDetails: false,
  },
};

function App() {
  const queryClient = useMemo(() => new QueryClient(), []);
  const [businessLogo, setBusinessLogo] = useState<string>("");

  const form = useForm<QuotationFormValues>({
    defaultValues: DEFAULT_QUOTE,
  });

  const handleLogoChange = (url: string) => {
    setBusinessLogo(url);
    form.setValue("businessLogo", url);
  };

  const onSubmit = (data: QuotationFormValues) => {
    console.log("Quotation saved", data);
    alert("Quotation data has been logged to the console.");
  };

  return (
    <QueryClientProvider client={queryClient}>
      <main className="min-h-screen bg-slate-50 text-slate-900 p-6">
        <div className="max-w-7xl mx-auto space-y-8">
          <header className="space-y-3">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-slate-500">Quotation Dashboard</p>
                <h1 className="text-3xl font-semibold text-slate-900">Quotation Builder</h1>
              </div>
              <Button type="button" onClick={() => form.reset(DEFAULT_QUOTE)}>
                Reset Form
              </Button>
            </div>
            <StepIndicator
              steps={[
                { number: 1, label: "Client" },
                { number: 2, label: "Items" },
                { number: 3, label: "Totals" },
                { number: 4, label: "Signature" },
              ]}
              currentStep={2}
            />
          </header>

          <section className="grid gap-6">
            <div className="grid gap-6 xl:grid-cols-[260px_1fr]">
              <BusinessLogoUpload value={businessLogo} onChange={handleLogoChange} />
              <div className="space-y-6">
                <YourDetailsSection form={form} />
                <ClientSection form={form} />
              </div>
            </div>

            <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
              <div className="space-y-6">
                <ShippingSection form={form} />
                <CustomFieldsSection form={form} />
                <ItemsTable form={form} />
              </div>
              <TotalsSection form={form} />
            </div>

            <SignatureSection form={form} />

            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="space-y-2">
                <h2 className="text-xl font-semibold">Finalize Quotation</h2>
                <p className="text-sm text-slate-500">Submit the quotation once all sections are completed.</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
                <Button type="button" variant="outline" onClick={() => console.log(form.getValues())}>
                  Log Values
                </Button>
                <Button type="submit">Save Quotation</Button>
              </div>
            </form>
          </section>
        </div>
      </main>
    </QueryClientProvider>
  );
}

export default App;
