import { useState, useEffect } from "react";
import api from "../api/axios";

export interface ReadinessEntry {
  id: number;
  date: string;         // "YYYY-MM-DD"
  energyScore: number;  // 1–10
  sleepScore: number;   // 1–10
  domsScore: number;    // 1–10
  globalScore: number;  // average of the three scores
}

const useReadiness = () => {
  const [entries, setEntries] = useState<ReadinessEntry[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEntries = async () => {
      try {
        const res = await api.get("/training/readiness");
        // Backend returns newest first — we reverse for the chart (left = oldest)
        const sorted = [...res.data].reverse();
        setEntries(sorted);
      } catch {
        setError("Could not load readiness history.");
      } finally {
        setLoading(false);
      }
    };

    fetchEntries();
  }, []);

  return { entries, loading, error };
};

export default useReadiness;
