export interface CustomField {
  id: string;
  name: string;
  value: string;
  type?: "text" | "date" | "number";
}

export interface Business {
  id: string;
  name: string;
  country: string;
  city?: string;
  address?: string;
  taxInfo?: TaxInfo;
  logo?: string;
}

export interface TaxInfo {
  gstin?: string;
  pan?: string;
  taxType?: string;
}

export interface Client {
  id: string;
  businessName: string;
  industry?: string;
  country: string;
  city?: string;
  address?: string;
  taxInfo?: TaxInfo;
  logo?: string;
  contacts?: Contact[];
}

export interface Contact {
  id: string;
  name: string;
  email?: string;
  phone?: string;
}

export interface ShippingAddress {
  businessName?: string;
  country?: string;
  address?: string;
  city?: string;
  postalCode?: string;
  state?: string;
}

export interface TransportDetails {
  transporterId?: string;
  distance?: number;
  modeOfTransport?: string;
  challanNumber?: string;
  challanDate?: Date;
  vehicleType?: string;
  vehicleNumber?: string;
  transactionType?: string;
  subSupplyType?: string;
}

export interface LineItem {
  id: string;
  name?: string;
  skuId?: string;
  description?: string;
  image?: string;
  batchCode?: string;
  expiryDate?: Date;
  column1?: string;
  hfhgchg?: number;
  hsnSac?: number;
  gstRate?: number;
  customField?: string;
  quantity?: number;
  rate?: number;
  amount?: number;
  cgst?: number;
  sgst?: number;
  hhh?: number;
  total?: number;
  unit?: string;
  warehouse?: string;
  groupId?: string;
}

export interface LineItemGroup {
  id: string;
  name: string;
  items: LineItem[];
}

export interface Discount {
  type: "percentage" | "fixed";
  value: number;
  label?: string;
}

export interface AdditionalCharge {
  id: string;
  label: string;
  value: number;
  type: "percentage" | "fixed";
}

export interface Column {
  id: string;
  code: string;
  name: string;
  type: "TEXT" | "NUMBER" | "CURRENCY" | "DATE";
  isPrivate?: boolean;
  isDefault?: boolean;
}

export interface TaxConfig {
  taxType: string;
  placeOfSupply: string;
  gstType: "IGST" | "CGST_SGST";
  cesses: Cess[];
  isReverseChargeApplicable: boolean;
}

export interface Cess {
  id: string;
  name: string;
  applyInInvoice: boolean;
}

export interface Signature {
  imageUrl?: string;
  label: string;
}

export interface TermsGroup {
  id: string;
  groupName?: string;
  terms: Term[];
}

export interface Term {
  id: string;
  content: string;
}

export interface NumberFormat {
  system: "india" | "us" | "guyana" | "custom";
  decimalDigits: "default" | "0" | "1" | "2" | "3" | "4";
  roundOffQuantity?: boolean;
  roundOffRate?: boolean;
  customSymbol?: string;
}

export interface AdvancedOptions {
  hsnColumnView: "default" | "compact" | "hidden";
  displayUnit: "merge_with_name" | "separate_column";
  taxSummaryInInvoice: "invoice_summary" | "line_item" | "none";
  hidePlaceOfSupply: boolean;
  showHsnSummary: boolean;
  addOriginalImages: boolean;
  showThumbnailsSeparate: boolean;
  showDescriptionFullWidth: boolean;
  hideSubtotalForGroups: boolean;
  showSku: boolean;
  showSerialNumbers: boolean;
  displayBatchDetails: boolean;
}

export interface QuotationFormData {
  // Header
  title: string;
  quotationNumber: string;
  quotationDate: Date;
  expiryDate?: Date;
  customFields: CustomField[];
  businessLogo?: string;

  // Your Details
  businessId?: string;

  // Client
  clientId?: string;

  // Shipping
  hasShipping: boolean;
  shippedFrom?: ShippingAddress;
  shippedTo?: ShippingAddress;
  transport?: TransportDetails;

  // Items
  currency: string;
  taxConfig: TaxConfig;
  numberFormat: NumberFormat;
  columns: Column[];
  items: LineItem[];
  groups: LineItemGroup[];
  discounts: Discount[];
  additionalCharges: AdditionalCharge[];
  summariseTotalQuantity: boolean;

  // Totals
  showTotalInWords: boolean;

  // Signature
  signature?: Signature;

  // Terms
  termsGroups: TermsGroup[];

  // Attachments
  attachments: File[];

  // Notes
  contactEmail?: string;
  contactPhone?: string;
  additionalNotes?: string;
  additionalInfo?: CustomField[];

  // Advanced
  advancedOptions: AdvancedOptions;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}