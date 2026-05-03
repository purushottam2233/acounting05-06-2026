import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchBusinesses,
  fetchClients,
  fetchCustomFields,
  fetchCurrencies,
  fetchWarehouses,
  fetchTransporters,
  fetchCountries,
  fetchIndustries,
  fetchPlacesOfSupply,
  createBusiness,
  createClient,
  createCustomField,
  createQuotation,
  uploadImage,
} from "../api/quotationApi";
import { Business, Client, CustomField } from "../types/quotation.types";

// ── Query Keys ────────────────────────────────────────────────
export const queryKeys = {
  businesses: ["businesses"] as const,
  clients: ["clients"] as const,
  customFields: ["customFields"] as const,
  currencies: ["currencies"] as const,
  warehouses: ["warehouses"] as const,
  transporters: ["transporters"] as const,
  countries: ["countries"] as const,
  industries: ["industries"] as const,
  placesOfSupply: ["placesOfSupply"] as const,
};

// ── Businesses ────────────────────────────────────────────────
export const useBusinesses = () =>
  useQuery({
    queryKey: queryKeys.businesses,
    queryFn: fetchBusinesses,
    staleTime: 5 * 60 * 1000,
  });

export const useCreateBusiness = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createBusiness,
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.businesses }),
  });
};

// ── Clients ────────────────────────────────────────────────────
export const useClients = () =>
  useQuery({
    queryKey: queryKeys.clients,
    queryFn: fetchClients,
    staleTime: 5 * 60 * 1000,
  });

export const useCreateClient = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createClient,
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.clients }),
  });
};

// ── Custom Fields ─────────────────────────────────────────────
export const useCustomFields = () =>
  useQuery({
    queryKey: queryKeys.customFields,
    queryFn: fetchCustomFields,
    staleTime: 10 * 60 * 1000,
  });

export const useCreateCustomField = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createCustomField,
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.customFields }),
  });
};

// ── Currencies ────────────────────────────────────────────────
export const useCurrencies = () =>
  useQuery({
    queryKey: queryKeys.currencies,
    queryFn: fetchCurrencies,
    staleTime: 60 * 60 * 1000,
  });

// ── Warehouses ────────────────────────────────────────────────
export const useWarehouses = () =>
  useQuery({
    queryKey: queryKeys.warehouses,
    queryFn: fetchWarehouses,
    staleTime: 5 * 60 * 1000,
  });

// ── Transporters ──────────────────────────────────────────────
export const useTransporters = () =>
  useQuery({
    queryKey: queryKeys.transporters,
    queryFn: fetchTransporters,
    staleTime: 5 * 60 * 1000,
  });

// ── Countries ─────────────────────────────────────────────────
export const useCountries = () =>
  useQuery({
    queryKey: queryKeys.countries,
    queryFn: fetchCountries,
    staleTime: 60 * 60 * 1000,
  });

// ── Industries ────────────────────────────────────────────────
export const useIndustries = () =>
  useQuery({
    queryKey: queryKeys.industries,
    queryFn: fetchIndustries,
    staleTime: 60 * 60 * 1000,
  });

// ── Places of Supply ──────────────────────────────────────────
export const usePlacesOfSupply = () =>
  useQuery({
    queryKey: queryKeys.placesOfSupply,
    queryFn: fetchPlacesOfSupply,
    staleTime: 60 * 60 * 1000,
  });

// ── Quotation Submit ──────────────────────────────────────────
export const useCreateQuotation = () => {
  return useMutation({ mutationFn: createQuotation });
};

// ── Image Upload ──────────────────────────────────────────────
export const useUploadImage = () => {
  return useMutation({ mutationFn: uploadImage });
};