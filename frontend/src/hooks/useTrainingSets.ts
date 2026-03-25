import { useState, useCallback, useEffect } from "react";
import { TrainingSet } from "../utils/metricsEngine";
import api from "../api/axios";

/* ──────────────── Interfaces ──────────────── */
interface SetData {
  exerciseName?: string;
  weight: number;
  reps: number;
  rir: number;
  date: string;
  sessionId?: number;
}
// Struttura dell'errore Axios — usata per distinguere errori di rete da errori HTTP
interface ApiError {
  code?: string;
  message?: string;
  response?: { status: number; data?: { message?: string } };
}

/**
 * Hook per le operazioni CRUD sulle serie di allenamento — persistite tramite API backend.
 */
const useTrainingSets = () => {
  const [sets, setSets] = useState<TrainingSet[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [fetchError, setFetchError] = useState<string | null>(null);

  // Carica tutte le serie al montaggio del componente
  useEffect(() => {
    // AbortController serve a cancellare la richiesta HTTP se il componente viene smontato
    // prima che la risposta arrivi (evita aggiornamenti su componenti non più visibili)
    const controller = new AbortController();
    const fetchSets = async () => {
      try {
        const res = await api.get("/training/sets", {
          signal: controller.signal,
        });
        setSets(res.data);
        setFetchError(null);
      } catch (err) {
        const error = err as ApiError;
        // ERR_CANCELED significa che sono io ad aver cancellato la richiesta — non è un errore reale
        if (error.code === "ERR_CANCELED") return;
        const status = error.response?.status;
        const msg =
          error.response?.data?.message ||
          error.message ||
          "Errore sconosciuto";
        console.error("[useTrainingSets] fetchSets failed:", status, msg, err);
        setFetchError(`Errore ${status ?? "di rete"}: ${msg}`);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };
    fetchSets();
    return () => controller.abort();
  }, []);

  const addSet = useCallback(
    async (
      setData: SetData,
      count: number = 1,
    ): Promise<TrainingSet | TrainingSet[]> => {
      try {
        let res;
        // Se l'utente vuole salvare più serie identiche, usa l'endpoint batch
        // che crea tutte le copie in una sola richiesta HTTP
        if (count > 1) {
          res = await api.post("/training/sets/batch", {
            setRequest: setData,
            count: count,
          });
          const newSets = res.data;
          // Aggiunge le nuove serie in cima alla lista (più recenti prima)
          setSets((prev) => [...newSets, ...prev]);
          return newSets;
        } else {
          res = await api.post("/training/sets", setData);
          const newSet = res.data;
          setSets((prev) => [newSet, ...prev]);
          return newSet;
        }
      } catch (err) {
        console.error("Failed to save set:", err);
        throw err;
      }
    },
    [],
  );

  const deleteSet = useCallback(async (id: number) => {
    try {
      await api.delete(`/training/sets/${id}`);
      setSets((prev) => prev.filter((s) => s.id !== id));
    } catch (err) {
      console.error("Failed to delete set:", err);
    }
  }, []);

  const clearSets = useCallback(async (ids: number[]): Promise<void> => {
    try {
      // Promise.all esegue tutte le DELETE in parallelo invece di una alla volta
      await Promise.all(ids.map((id) => api.delete(`/training/sets/${id}`)));
      // Rimuove dallo stato locale solo le serie effettivamente eliminate
      setSets((prev) =>
        prev.filter((s) => s.id != undefined && !ids.includes(s.id)),
      );
    } catch (err) {
      console.error("Failed to clear sets:", err);
    }
  }, []);

  const refresh = useCallback(async () => {
    try {
      const res = await api.get("/training/sets");
      setSets(res.data);
    } catch (err) {
      console.error("Failed to refresh sets:", err);
    }
  }, []);

  return {
    sets,
    loading,
    fetchError,
    addSet,
    deleteSet,
    clearSets,
    refresh,
  };
};

export default useTrainingSets;
