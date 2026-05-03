// import { Business, Client, CustomField, ApiResponse } from "./'Quotation.ts";

const BASE_URL = process.env.REACT_APP_API_URL || "https://api.example.com";

const headers = {
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
};

// ── Businesses ──────────────────────────────────────────────
export const fetchBusinesses = async (): Promise<Business[]> => {
  const res = await fetch(`${BASE_URL}/businesses`, { headers });
  if (!res.ok) throw new Error("Failed to fetch businesses");
  const json: ApiResponse<Business[]> = await res.json();
  return json.data;
};

export const createBusiness = async (
  data: Omit<Business, "id">
): Promise<Business> => {
  const res = await fetch(`${BASE_URL}/businesses`, {
    method: "POST",
    headers,
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create business");
  const json: ApiResponse<Business> = await res.json();
  return json.data;
};

export const updateBusiness = async (
  id: string,
  data: Partial<Business>
): Promise<Business> => {
  const res = await fetch(`${BASE_URL}/businesses/${id}`, {
    method: "PUT",
    headers,
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update business");
  const json: ApiResponse<Business> = await res.json();
  return json.data;
};

// ── Clients ──────────────────────────────────────────────────
export const fetchClients = async (): Promise<Client[]> => {
  const res = await fetch(`${BASE_URL}/clients`, { headers });
  if (!res.ok) throw new Error("Failed to fetch clients");
  const json: ApiResponse<Client[]> = await res.json();
  return json.data;
};

export const createClient = async (
  data: Omit<Client, "id">
): Promise<Client> => {
  const res = await fetch(`${BASE_URL}/clients`, {
    method: "POST",
    headers,
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create client");
  const json: ApiResponse<Client> = await res.json();
  return json.data;
};

// ── Custom Fields ────────────────────────────────────────────
export const fetchCustomFields = async (): Promise<CustomField[]> => {
  const res = await fetch(`${BASE_URL}/custom-fields`, { headers });
  if (!res.ok) throw new Error("Failed to fetch custom fields");
  const json: ApiResponse<CustomField[]> = await res.json();
  return json.data;
};

export const createCustomField = async (
  data: Omit<CustomField, "id">
): Promise<CustomField> => {
  const res = await fetch(`${BASE_URL}/custom-fields`, {
    method: "POST",
    headers,
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create custom field");
  const json: ApiResponse<CustomField> = await res.json();
  return json.data;
};

// ── Currencies ───────────────────────────────────────────────
export interface Currency {
  code: string;
  name: string;
  symbol: string;
}

export const fetchCurrencies = async (): Promise<Currency[]> => {
  const res = await fetch(`${BASE_URL}/currencies`, { headers });
  if (!res.ok) throw new Error("Failed to fetch currencies");
  const json: ApiResponse<Currency[]> = await res.json();
  return json.data;
};

// ── Warehouses ───────────────────────────────────────────────
export interface Warehouse {
  id: string;
  name: string;
  address?: string;
}

export const fetchWarehouses = async (): Promise<Warehouse[]> => {
  const res = await fetch(`${BASE_URL}/warehouses`, { headers });
  if (!res.ok) throw new Error("Failed to fetch warehouses");
  const json: ApiResponse<Warehouse[]> = await res.json();
  return json.data;
};

// ── Transporters ─────────────────────────────────────────────
export interface Transporter {
  id: string;
  name: string;
  gstin?: string;
}

export const fetchTransporters = async (): Promise<Transporter[]> => {
  const res = await fetch(`${BASE_URL}/transporters`, { headers });
  if (!res.ok) throw new Error("Failed to fetch transporters");
  const json: ApiResponse<Transporter[]> = await res.json();
  return json.data;
};

// ── Quotation ────────────────────────────────────────────────
export const createQuotation = async (data: FormData): Promise<{ id: string }> => {
  const res = await fetch(`${BASE_URL}/quotations`, {
    method: "POST",
    headers: { Authorization: `Bearer ${localStorage.getItem("token") || ""}` },
    body: data,
  });
  if (!res.ok) throw new Error("Failed to create quotation");
  const json: ApiResponse<{ id: string }> = await res.json();
  return json.data;
};

// ── Image Upload ─────────────────────────────────────────────
export const uploadImage = async (file: File): Promise<{ url: string }> => {
  const formData = new FormData();
  formData.append("file", file);
  const res = await fetch(`${BASE_URL}/upload`, {
    method: "POST",
    headers: { Authorization: `Bearer ${localStorage.getItem("token") || ""}` },
    body: formData,
  });
  if (!res.ok) throw new Error("Failed to upload image");
  const json: ApiResponse<{ url: string }> = await res.json();
  return json.data;
};

// ── Countries ────────────────────────────────────────────────
export const fetchCountries = async (): Promise<{ code: string; name: string }[]> => {
  // Static list for demo — replace with API call
  return [
    { code: "IN", name: "India" },
    { code: "US", name: "United States" },
    { code: "GB", name: "United Kingdom" },
    { code: "AE", name: "United Arab Emirates" },
    { code: "SG", name: "Singapore" },
    { code: "AU", name: "Australia" },
    { code: "CA", name: "Canada" },
    { code: "DE", name: "Germany" },
    { code: "FR", name: "France" },
    { code: "JP", name: "Japan" },
  ];
};

// ── Industries ───────────────────────────────────────────────
export const fetchIndustries = async (): Promise<string[]> => {
  return [
    "Technology",
    "Healthcare",
    "Finance",
    "Education",
    "Manufacturing",
    "Retail",
    "Construction",
    "Agriculture",
    "Transportation",
    "Real Estate",
    "Consulting",
    "Media & Entertainment",
    "Food & Beverage",
    "Hospitality",
    "Legal",
  ];
};

// ── GST Places of Supply ─────────────────────────────────────
export const fetchPlacesOfSupply = async (): Promise<string[]> => {
  return [
    "Other Territory",
    "Jammu and Kashmir",
    "Himachal Pradesh",
    "Punjab",
    "Chandigarh",
    "Uttarakhand",
    "Haryana",
    "Delhi",
    "Rajasthan",
    "Uttar Pradesh",
    "Bihar",
    "Sikkim",
    "Arunachal Pradesh",
    "Nagaland",
    "Manipur",
    "Mizoram",
    "Tripura",
    "Meghalaya",
    "Assam",
    "West Bengal",
    "Jharkhand",
    "Odisha",
    "Chhattisgarh",
    "Madhya Pradesh",
    "Gujarat",
    "Daman and Diu",
    "Dadra and Nagar Haveli",
    "Maharashtra",
    "Karnataka",
    "Goa",
    "Lakshadweep",
    "Kerala",
    "Tamil Nadu",
    "Puducherry",
    "Andaman and Nicobar Islands",
    "Telangana",
    "Andhra Pradesh",
  ];
};