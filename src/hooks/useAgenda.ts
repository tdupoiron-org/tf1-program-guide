import { useState, useCallback, useEffect } from "react";
import { Program } from "@/lib/types";

const AGENDA_KEY = "tf1-agenda";

export function useAgenda() {
  const [agendaIds, setAgendaIds] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(AGENDA_KEY) ?? "[]") as string[];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(AGENDA_KEY, JSON.stringify(agendaIds));
  }, [agendaIds]);

  const addToAgenda = useCallback((program: Program) => {
    setAgendaIds((prev) => (prev.includes(program.id) ? prev : [...prev, program.id]));
  }, []);

  const removeFromAgenda = useCallback((programId: string) => {
    setAgendaIds((prev) => prev.filter((id) => id !== programId));
  }, []);

  const isInAgenda = useCallback(
    (programId: string) => agendaIds.includes(programId),
    [agendaIds]
  );

  const clearAgenda = useCallback(() => {
    setAgendaIds([]);
  }, []);

  return { agendaIds, addToAgenda, removeFromAgenda, isInAgenda, clearAgenda };
}
