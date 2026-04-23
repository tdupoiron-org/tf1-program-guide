import { useState, useCallback, useRef } from "react";
import { Program } from "@/lib/types";
import { tf1Programs } from "@/lib/mockData";
import { SmartSearchEvent } from "@/lib/smartSearchTypes";

const SMART_SEARCH_URL = "http://localhost:3001/api/smart-search";

interface SmartSearchState {
  isLoading: boolean;
  streamText: string;
  programs: Program[];
  error: string | null;
}

export function useSmartSearch() {
  const [state, setState] = useState<SmartSearchState>({
    isLoading: false,
    streamText: "",
    programs: [],
    error: null,
  });

  const abortedRef = useRef(false);

  const search = useCallback(async (query: string) => {
    abortedRef.current = true; // cancel any pending request
    abortedRef.current = false;

    setState({ isLoading: true, streamText: "", programs: [], error: null });

    try {
      const response = await fetch(SMART_SEARCH_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });

      if (!response.ok) {
        throw new Error(`Erreur serveur (${response.status})`);
      }

      const reader = response.body!.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        if (abortedRef.current) break;

        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          try {
            const event: SmartSearchEvent = JSON.parse(line.slice(6));

            if (event.type === "delta") {
              setState((prev) => ({ ...prev, streamText: prev.streamText + event.content }));
            } else if (event.type === "programs") {
              const matched = tf1Programs.filter((p) => event.programIds.includes(p.id));
              setState((prev) => ({ ...prev, programs: matched }));
            } else if (event.type === "done") {
              const matched = tf1Programs.filter((p) => event.programIds.includes(p.id));
              setState((prev) => ({ ...prev, isLoading: false, programs: matched }));
            } else if (event.type === "error") {
              setState((prev) => ({ ...prev, isLoading: false, error: event.message }));
            }
          } catch {
            // ignore malformed events
          }
        }
      }

      if (!abortedRef.current) {
        setState((prev) => ({ ...prev, isLoading: false }));
      }
    } catch (err) {
      if (!abortedRef.current) {
        setState((prev) => ({
          ...prev,
          isLoading: false,
          error:
            err instanceof Error
              ? err.message.includes("Failed to fetch")
                ? "Impossible de se connecter au serveur Smart Search. Assurez-vous qu'il est démarré (npm run dev:server)."
                : err.message
              : "Erreur inconnue",
        }));
      }
    }
  }, []);

  const reset = useCallback(() => {
    abortedRef.current = true;
    setState({ isLoading: false, streamText: "", programs: [], error: null });
  }, []);

  return { ...state, search, reset };
}
