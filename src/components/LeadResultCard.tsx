import { FormEvent, useEffect, useState } from "react";
import { assignLead } from "../api/leads";
import { extractErrorMessage } from "../api/client";
import { listSalesOfficers, SalesOfficer } from "../api/salesOfficers";
import type { LeadSearchResult } from "../api/leads";

export function LeadResultCard({ lead }: { lead: LeadSearchResult }) {
  const [officers, setOfficers] = useState<SalesOfficer[]>([]);
  const [employeeId, setEmployeeId] = useState("");
  const [opportunityValue, setOpportunityValue] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [assigned, setAssigned] = useState(!!lead.currentAssignment);

  useEffect(() => {
    listSalesOfficers().then(setOfficers).catch(() => setOfficers([]));
  }, []);

  async function handleAssign(event: FormEvent) {
    event.preventDefault();
    if (!employeeId) {
      setError("Select a sales officer");
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      await assignLead(lead.id, employeeId, opportunityValue ? Number(opportunityValue) : undefined);
      setAssigned(true);
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-navy">{lead.name}</h3>
            <span className="rounded-full bg-gold/20 px-2 py-0.5 text-xs font-medium text-gold">
              Biltrax
            </span>
          </div>
          <p className="mt-1 text-sm text-gray-500">
            {lead.area ?? lead.region ?? "—"}
            {lead.landmark ? ` · ${lead.landmark}` : ""}
          </p>
          <p className="mt-1 text-xs text-gray-400">
            Lead ID: <span className="font-medium text-gray-600">{lead.leadId}</span>
            {" · "}Received {new Date(lead.receivedAt).toLocaleDateString()}
          </p>
        </div>
        {lead.latestStatus && (
          <span className="whitespace-nowrap rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">
            {lead.latestStatus}
          </span>
        )}
      </div>

      <div className="mt-4 border-t border-gray-100 pt-4">
        {assigned ? (
          <p className="text-sm font-medium text-green-700">Assigned</p>
        ) : (
          <form className="flex flex-wrap items-end gap-3" onSubmit={handleAssign}>
            <label className="flex flex-col gap-1 text-xs text-gray-500">
              Assign to
              <select
                value={employeeId}
                onChange={(e) => setEmployeeId(e.target.value)}
                className="min-w-[220px] rounded-lg border border-gray-200 px-3 py-2 text-sm"
              >
                <option value="">Select sales officer</option>
                {officers.map((officer) => (
                  <option key={officer.employeeMasterId} value={officer.employeeMasterId}>
                    {officer.name}
                    {officer.salesOfficeName ? ` — ${officer.salesOfficeName}` : ""}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1 text-xs text-gray-500">
              Opportunity (₹)
              <input
                type="number"
                min={0}
                placeholder="Estimated value"
                value={opportunityValue}
                onChange={(e) => setOpportunityValue(e.target.value)}
                className="w-36 rounded-lg border border-gray-200 px-3 py-2 text-sm"
              />
            </label>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
            >
              {submitting ? "Assigning…" : "Assign"}
            </button>
            {error && <p className="w-full text-sm text-red-600">{error}</p>}
          </form>
        )}
      </div>
    </div>
  );
}
