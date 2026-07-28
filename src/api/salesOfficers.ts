import { apiClient } from "./client";

export interface SalesOfficer {
  employeeMasterId: string;
  empCode: string | null;
  name: string;
  salesOfficeName: string | null;
  regionName: string | null;
}

export async function listSalesOfficers(query?: string): Promise<SalesOfficer[]> {
  const { data } = await apiClient.get<{ officers: SalesOfficer[] }>("/api/sales-officers", {
    params: query ? { q: query } : undefined,
  });
  return data.officers;
}
