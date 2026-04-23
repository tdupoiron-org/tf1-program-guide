import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Program } from "@/lib/types";
import { useSmartSearch } from "@/hooks/useSmartSearch";
import { getCategoryColor, formatTime, formatDuration } from "@/lib/filters";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sparkle,
  X,
  MagnifyingGlass,
  Television,
  Clock,
  CalendarPlus,
  Check,
  Warning,
  CircleNotch,
} from "@phosphor-icons/react";

const EXAMPLE_QUERIES = [
  "Un film pour me détendre ce soir 🍿",
  "Quelque chose de drôle pour toute la famille 😄",
  "Un documentaire fascinant 🌍",
  "Du sport en direct 🏆",
  "Une série policière palpitante 🔍",
  "Les infos du jour 📰",
];

interface SmartSearchResultCardProps {
  program: Program;
  isInAgenda: boolean;
  onAddToAgenda: (program: Program) => void;
  onRemoveFromAgenda: (programId: string) => void;
  onClick: (program: Program) => void;
}

function SmartSearchResultCard({
  program,
  isInAgenda,
  onAddToAgenda,
  onRemoveFromAgenda,
  onClick,
}: SmartSearchResultCardProps) {
  const [justAdded, setJustAdded] = useState(false);

  const handleAgenda = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isInAgenda) {
      onRemoveFromAgenda(program.id);
    } else {
      onAddToAgenda(program);
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 2000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="group relative rounded-xl border bg-card hover:border-primary/30 hover:shadow-md transition-all duration-200 overflow-hidden cursor-pointer"
      onClick={() => onClick(program)}
    >
      <div className="flex gap-3 p-4">
        <div className="relative shrink-0 w-24 h-14 rounded-lg overflow-hidden bg-muted">
          <img
            src={program.imageUrl}
            alt={program.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          {program.isLive && (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="bg-accent text-accent-foreground text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse-live" />
                LIVE
              </span>
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="font-semibold text-sm leading-tight truncate group-hover:text-primary transition-colors">
                {program.title}
              </h3>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <Badge
                  variant="outline"
                  className={`${getCategoryColor(program.category)} border text-[10px] font-medium uppercase tracking-wider py-0`}
                >
                  {program.category}
                </Badge>
                <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                  <Television size={11} weight="fill" />
                  {program.channel}
                </span>
              </div>
            </div>

            <Button
              size="sm"
              variant={isInAgenda ? "default" : "outline"}
              className={`shrink-0 h-7 px-2 text-xs gap-1 transition-all duration-200 ${
                justAdded ? "bg-green-500 border-green-500 text-white hover:bg-green-600" : ""
              }`}
              onClick={handleAgenda}
            >
              {isInAgenda ? (
                <>
                  <Check size={12} weight="bold" />
                  Agenda
                </>
              ) : (
                <>
                  <CalendarPlus size={12} weight="bold" />
                  Agenda
                </>
              )}
            </Button>
          </div>

          <p className="text-xs text-muted-foreground mt-1.5 line-clamp-2 leading-relaxed">
            {program.description}
          </p>

          <div className="flex items-center gap-3 mt-2">
            <span className="flex items-center gap-1 text-xs font-medium text-foreground">
              <Clock size={12} weight="bold" />
              {formatTime(program.startTime)}
            </span>
            <span className="text-xs text-muted-foreground">{formatDuration(program.duration)}</span>
            {program.hosts && program.hosts.length > 0 && (
              <span className="text-xs text-muted-foreground truncate">
                avec {program.hosts.slice(0, 2).join(", ")}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

interface SmartSearchProps {
  open: boolean;
  onClose: () => void;
  onProgramClick: (program: Program) => void;
  isInAgenda: (id: string) => boolean;
  onAddToAgenda: (program: Program) => void;
  onRemoveFromAgenda: (id: string) => void;
}

export function SmartSearch({
  open,
  onClose,
  onProgramClick,
  isInAgenda,
  onAddToAgenda,
  onRemoveFromAgenda,
}: SmartSearchProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const { isLoading, streamText, programs, error, search, reset } = useSmartSearch();

  // Focus input when modal opens
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const handleClose = useCallback(() => {
    reset();
    setQuery("");
    onClose();
  }, [reset, onClose]);

  const handleSubmit = useCallback(
    (q: string) => {
      const trimmed = q.trim();
      if (!trimmed) return;
      setQuery(trimmed);
      search(trimmed);
    },
    [search]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSubmit(query);
    }
  };

  const hasResults = programs.length > 0;
  const hasResponse = streamText.length > 0 || isLoading;

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -16 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed left-1/2 top-[10%] z-50 w-full max-w-2xl -translate-x-1/2 px-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rounded-2xl border bg-background shadow-2xl overflow-hidden">
              {/* Search input */}
              <div className="flex items-center gap-3 px-5 py-4 border-b">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 shrink-0">
                  <Sparkle size={18} weight="fill" className="text-primary" />
                </div>

                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Décrivez votre humeur ou ce que vous voulez regarder…"
                  className="flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground/60 text-foreground"
                  disabled={isLoading}
                />

                <div className="flex items-center gap-2 shrink-0">
                  {query && !isLoading && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 w-7 p-0"
                      onClick={() => {
                        setQuery("");
                        reset();
                      }}
                    >
                      <X size={14} />
                    </Button>
                  )}
                  <Button
                    size="sm"
                    className="h-8 px-3 gap-1.5"
                    onClick={() => handleSubmit(query)}
                    disabled={isLoading || !query.trim()}
                  >
                    {isLoading ? (
                      <CircleNotch size={14} className="animate-spin" />
                    ) : (
                      <MagnifyingGlass size={14} weight="bold" />
                    )}
                    Rechercher
                  </Button>
                </div>

                <Button variant="ghost" size="sm" className="h-7 w-7 p-0 ml-1 shrink-0" onClick={handleClose}>
                  <X size={16} />
                </Button>
              </div>

              {/* Content area */}
              <div className="max-h-[60vh] overflow-y-auto">
                {/* Example queries (idle state) */}
                {!hasResponse && !error && (
                  <div className="px-5 py-5">
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
                      Exemples de recherche
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {EXAMPLE_QUERIES.map((example) => (
                        <button
                          key={example}
                          onClick={() => handleSubmit(example)}
                          className="text-sm px-3 py-1.5 rounded-full border bg-muted/50 hover:bg-muted hover:border-primary/30 text-foreground/80 hover:text-foreground transition-all duration-150"
                        >
                          {example}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Error state */}
                {error && (
                  <div className="px-5 py-5">
                    <div className="flex items-start gap-3 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive">
                      <Warning size={18} weight="fill" className="shrink-0 mt-0.5" />
                      <p className="text-sm leading-relaxed">{error}</p>
                    </div>
                  </div>
                )}

                {/* Streaming AI response */}
                {hasResponse && (
                  <div className="px-5 pt-5">
                    <div className="flex items-start gap-3 mb-5">
                      <div className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 shrink-0 mt-0.5">
                        <Sparkle size={14} weight="fill" className="text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm leading-relaxed text-foreground">
                          {streamText}
                          {isLoading && !streamText && (
                            <span className="inline-flex items-center gap-1 text-muted-foreground">
                              <CircleNotch size={14} className="animate-spin" />
                              Analyse en cours…
                            </span>
                          )}
                          {isLoading && streamText && (
                            <span className="inline-block w-0.5 h-4 bg-primary ml-0.5 animate-pulse align-middle" />
                          )}
                        </p>
                      </div>
                    </div>

                    {/* Program result cards */}
                    {hasResults && (
                      <div className="space-y-2 pb-5">
                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
                          {programs.length} programme{programs.length > 1 ? "s" : ""} suggéré{programs.length > 1 ? "s" : ""}
                        </p>
                        {programs.map((program) => (
                          <SmartSearchResultCard
                            key={program.id}
                            program={program}
                            isInAgenda={isInAgenda(program.id)}
                            onAddToAgenda={onAddToAgenda}
                            onRemoveFromAgenda={onRemoveFromAgenda}
                            onClick={(p) => {
                              onProgramClick(p);
                              handleClose();
                            }}
                          />
                        ))}
                      </div>
                    )}

                    {/* Loading skeleton while waiting for programs */}
                    {isLoading && !hasResults && (
                      <div className="space-y-2 pb-5">
                        {[1, 2].map((i) => (
                          <div key={i} className="rounded-xl border bg-card p-4 animate-pulse">
                            <div className="flex gap-3">
                              <div className="w-24 h-14 rounded-lg bg-muted" />
                              <div className="flex-1 space-y-2">
                                <div className="h-3 bg-muted rounded w-3/4" />
                                <div className="h-2.5 bg-muted rounded w-1/2" />
                                <div className="h-2 bg-muted rounded w-full" />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="px-5 py-3 border-t bg-muted/30 flex items-center justify-between">
                <p className="text-xs text-muted-foreground">
                  Propulsé par{" "}
                  <span className="font-medium text-foreground">GitHub Copilot</span>
                </p>
                <kbd className="text-xs text-muted-foreground bg-muted border rounded px-1.5 py-0.5">
                  Échap pour fermer
                </kbd>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
