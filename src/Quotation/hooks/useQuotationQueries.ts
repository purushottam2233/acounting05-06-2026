import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchQuotations, createQuotation, updateQuotation, deleteQuotation } from "../api/quotationApi";
import { QuotationFormValues } from "../types/quotation.types";

export function useQuotations() {
  return useQuery(["quotations"], fetchQuotations);
}

export function useCreateQuotation() {
  const queryClient = useQueryClient();
  return useMutation((data: QuotationFormValues) => createQuotation(data), {
    onSuccess: () => {
      queryClient.invalidateQueries(["quotations"]);
    },
  });
}

export function useUpdateQuotation() {
  const queryClient = useQueryClient();
  return useMutation(
    ({ id, data }: { id: string; data: QuotationFormValues }) => updateQuotation(id, data),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(["quotations"]);
      },
    }
  );
}

export function useDeleteQuotation() {
  const queryClient = useQueryClient();
  return useMutation((id: string) => deleteQuotation(id), {
    onSuccess: () => {
      queryClient.invalidateQueries(["quotations"]);
    },
  });
}
