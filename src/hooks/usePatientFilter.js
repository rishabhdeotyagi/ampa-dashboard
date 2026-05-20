/**
 * @file hooks/usePatientFilter.js
 * @description Custom hook encapsulating patient search and filter state.
 * Separating this logic keeps view components lean and this logic independently testable.
 */

import { useState, useMemo } from "react";

/**
 * @param {Array} patients - Full patient list to filter.
 * @returns {{ filtered, search, setSearch, statusFilter, setStatusFilter }}
 */
export function usePatientFilter(patients) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = useMemo(() => {
    const query = search.toLowerCase();
    return patients.filter((p) => {
      const matchesStatus = statusFilter === "All" || p.status === statusFilter;
      const matchesSearch =
        p.name.toLowerCase().includes(query) ||
        p.condition.toLowerCase().includes(query);
      return matchesStatus && matchesSearch;
    });
  }, [patients, search, statusFilter]);

  return { filtered, search, setSearch, statusFilter, setStatusFilter };
}
