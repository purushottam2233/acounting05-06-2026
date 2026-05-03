import { z } from "zod";

export const customFieldSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Field name is required"),
  value: z.string(),
  type: z.enum(["text", "date", "number"]).optional(),
});

export const taxInfoSchema = z.object({
  gstin: z.string().optional(),
  pan: z.string().optional(),
  taxType: z.string().optional(),
});

export const businessSchema = z.object({
  name: z.string().min(1, "Business name is required"),
  country: z.string().min(1, "Country is required"),
  city: z.string().optional(),
  address: z.string().optional(),
  taxInfo: taxInfoSchema.optional(),
  logo: z.string().optional(),
  updatePreviousAndFuture: z.boolean().optional(),
  updateFutureOnly: z.boolean().optional(),
});

export const contactSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Contact name is required"),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().optional(),
});

export const clientSchema = z.object({
  businessName: z.string().min(1, "Business name is required"),
  industry: z.string().optional(),
  country: z.string().min(1, "Country is required"),
  city: z.string().optional(),
  address: z.string().optional(),
  taxInfo: taxInfoSchema.optional(),
  logo: z.string().optional(),
  contacts: z.array(contactSchema).optional(),
});

export const shippingAddressSchema = z.object({
  businessName: z.string().optional(),
  country: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  postalCode: z.string().optional(),
  state: z.string().optional(),
});

export const transportSchema = z.object({
  transporterId: z.string().optional(),
  distance: z.number().optional(),
  modeOfTransport: z.string().optional(),
  challanNumber: z.string().optional(),
  challanDate: z.date().optional(),
  vehicleType: z.string().optional(),
  vehicleNumber: z.string().optional(),
  transactionType: z.string().optional(),
  subSupplyType: z.string().optional(),
});

export const cessSchema = z.object({
  id: z.string(),
  name: z.string(),
  applyInInvoice: z.boolean(),
});

export const taxConfigSchema = z.object({
  taxType: z.string().min(1, "Tax type is required"),
  placeOfSupply: z.string().min(1, "Place of supply is required"),
  gstType: z.enum(["IGST", "CGST_SGST"]),
  cesses: z.array(cessSchema),
  isReverseChargeApplicable: z.boolean(),
});

export const lineItemSchema = z.object({
  id: z.string(),
  name: z.string().optional(),
  skuId: z.string().optional(),
  description: z.string().optional(),
  batchCode: z.string().optional(),
  expiryDate: z.date().optional(),
  column1: z.string().optional(),
  hfhgchg: z.number().optional(),
  hsnSac: z.number().optional(),
  gstRate: z.number().optional(),
  quantity: z.number().min(0).optional(),
  rate: z.number().min(0).optional(),
  unit: z.string().optional(),
  warehouse: z.string().optional(),
  groupId: z.string().optional(),
});

export const termSchema = z.object({
  id: z.string(),
  content: z.string(),
});

export const termsGroupSchema = z.object({
  id: z.string(),
  groupName: z.string().optional(),
  terms: z.array(termSchema),
});

export const numberFormatSchema = z.object({
  system: z.enum(["india", "us", "guyana", "custom"]),
  decimalDigits: z.enum(["default", "0", "1", "2", "3", "4"]),
  roundOffQuantity: z.boolean().optional(),
  roundOffRate: z.boolean().optional(),
  customSymbol: z.string().optional(),
});

export const advancedOptionsSchema = z.object({
  hsnColumnView: z.enum(["default", "compact", "hidden"]),
  displayUnit: z.enum(["merge_with_name", "separate_column"]),
  taxSummaryInInvoice: z.enum(["invoice_summary", "line_item", "none"]),
  hidePlaceOfSupply: z.boolean(),
  showHsnSummary: z.boolean(),
  addOriginalImages: z.boolean(),
  showThumbnailsSeparate: z.boolean(),
  showDescriptionFullWidth: z.boolean(),
  hideSubtotalForGroups: z.boolean(),
  showSku: z.boolean(),
  showSerialNumbers: z.boolean(),
  displayBatchDetails: z.boolean(),
});

export const quotationSchema = z.object({
  title: z.string().min(1, "Quotation title is required"),
  quotationNumber: z.string().min(1, "Quotation number is required"),
  quotationDate: z.date(),
  expiryDate: z.date().optional(),
  customFields: z.array(customFieldSchema),
  businessLogo: z.string().optional(),
  businessId: z.string().optional(),
  clientId: z.string().optional(),
  hasShipping: z.boolean(),
  shippedFrom: shippingAddressSchema.optional(),
  shippedTo: shippingAddressSchema.optional(),
  transport: transportSchema.optional(),
  currency: z.string().min(1, "Currency is required"),
  taxConfig: taxConfigSchema,
  items: z.array(lineItemSchema),
  discounts: z.array(z.any()),
  additionalCharges: z.array(z.any()),
  summariseTotalQuantity: z.boolean(),
  showTotalInWords: z.boolean(),
  termsGroups: z.array(termsGroupSchema),
  contactEmail: z.string().email().optional().or(z.literal("")),
  contactPhone: z.string().optional(),
  additionalNotes: z.string().optional(),
  advancedOptions: advancedOptionsSchema,
});

export type BusinessFormValues = z.infer<typeof businessSchema>;
export type ClientFormValues = z.infer<typeof clientSchema>;
export type TaxConfigFormValues = z.infer<typeof taxConfigSchema>;
export type QuotationFormValues = z.infer<typeof quotationSchema>;