import { QuotationFormValues } from "../types/quotation.types";

const API_BASE = "/api/quotations";

export async function fetchQuotations() {
  const response = await fetch(API_BASE);
  if (!response.ok) {
    throw new Error("Failed to load quotations");
  }
  return response.json();
}

export async function createQuotation(data: QuotationFormValues) {
  const response = await fetch(API_BASE, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to create quotation");
  }

  return response.json();
}

export async function updateQuotation(id: string, data: QuotationFormValues) {
  const response = await fetch(`${API_BASE}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to update quotation");
  }

  return response.json();
}

export async function deleteQuotation(id: string) {
  const response = await fetch(`${API_BASE}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete quotation");
  }

  return response.json();
}
