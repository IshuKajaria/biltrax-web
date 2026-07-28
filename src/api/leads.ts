import { apiClient } from "./client";

export interface AssignmentSummary {
  assignedToEmployeeId: string;
  assignedAt: string;
  status: "PENDING_PUSH" | "PUSHED" | "FAILED";
}

export interface LeadSearchResult {
  id: string;
  leadId: string;
  name: string;
  area: string | null;
  region: string | null;
  landmark: string | null;
  latestStatus: string | null;
  receivedAt: string;
  currentAssignment: AssignmentSummary | null;
}

export async function searchLeads(query: string): Promise<LeadSearchResult[]> {
  const { data } = await apiClient.get<{ results: LeadSearchResult[] }>("/api/leads/search", {
    params: { q: query },
  });
  return data.results;
}

export async function assignLead(
  leadId: string,
  employeeId: string,
  opportunityValue?: number
): Promise<void> {
  await apiClient.post(`/api/leads/${leadId}/assign`, { employeeId, opportunityValue });
}
