import { useNavigate } from "react-router-dom";
import { useMemo } from "react";
import { tf1Programs, TF1_GROUP_CHANNELS } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { formatTime, formatDuration } from "@/lib/filters";
import { Television, Clock, FilmSlate, Newspaper, Trophy, Smiley, Baby, Play } from "@phosphor-icons/react";
import { motion } from "framer-motion";

const CHANNEL_STYLES: Record<string, { bg: string; text: string; border: string; accent: string }> = {
  TF1:                { bg: "#0057B7", text: "#FFFFFF", border: "#FF0014", accent: "#FF0014" },
  TMC:                { bg: "#000000", text: "#FFFFFF", border: "#D4D4D4", accent: "#D4D4D4" },
  TFX:                { bg: "#FF6600", text: "#FFFFFF", border: "#000000", accent: "#000000" },
  LCI:                { bg: "#004494", text: "#FFFFFF", border: "#D90221", accent: "#D90221" },
  "TF1 Séries Films": { bg: "#7924C1", text: "#FFFFFF", border: "#1B1B1B", accent: "#6EDFF6" },
  "TV Breizh":        { bg: "#1B3A6B", text: "#FFFFFF", border: "#E5A823", accent: "#E5A823" },
  "Histoire TV":      { bg: "#2C2C2C", text: "#FFFFFF", border: "#C8A96E", accent: "#C8A96E" },
  "Ushuaïa TV":       { bg: "#005F3B", text: "#FFFFFF", border: "#6EDFF6", accent: "#6EDFF6" },
  Serieclub:          { bg: "#8B0000", text: "#FFFFFF", border: "#FFD700", accent: "#FFD700" },
};

interface QuickFilter {
  label: string;
  category: string;
  icon: React.ReactNode;
  color: string;
}

const QUICK_FILTERS: QuickFilter[] = [
  { label: "Films",      category: "Movies",                  icon: <FilmSlate size={24} weight="fill" />,    color: "bg-purple-600 hover:bg-purple-700" },
  { label: "Séries",     category: "Series & Drama",          icon: <Play size={24} weight="fill" />,          color: "bg-pink-600 hover:bg-pink-700" },
  { label: "Infos",      category: "News & Current Affairs",  icon: <Newspaper size={24} weight="fill" />,    color: "bg-blue-700 hover:bg-blue-800" },
  { label: "Sport",      category: "Sports",                  icon: <Trophy size={24} weight="fill" />,        color: "bg-green-600 hover:bg-green-700" },
  { label: "Divertissement", category: "Entertainment & Variety", icon: <Smiley size={24} weight="fill" />,  color: "bg-yellow-500 hover:bg-yellow-600 text-black" },
  { label: "Jeunesse",   category: "Kids & Family",           icon: <Baby size={24} weight="fill" />,          color: "bg-cyan-500 hover:bg-cyan-600 text-black" },
];

const FOOTER_LINKS = [
  { label: "À propos", href: "#" },
  { label: "Mentions légales", href: "#" },
  { label: "Politique de confidentialité", href: "#" },
  { label: "Accessibilité", href: "#" },
  { label: "Contact", href: "#" },
];

export function LandingPage() {
  const navigate = useNavigate();

  const featuredPrograms = useMemo(() => {
    const today = new Date();
    return tf1Programs
      .filter(
        (p) =>
          p.isFeatured &&
          new Date(p.startTime).toDateString() === today.toDateString()
      )
      .slice(0, 8);
  }, []);

  const handleBrowseGuide = () => navigate("/guide");

  const handleQuickFilter = (category: string) => {
    navigate(`/guide?category=${encodeURIComponent(category)}`);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden text-white"
        style={{ background: "linear-gradient(135deg, var(--tf1-gulf-blue) 0%, var(--tf1-klein-blue) 60%, #003399 100%)" }}
      >
        {/* Decorative tricolor bars */}
        <div className="absolute bottom-0 left-0 right-0 flex h-2">
          <div className="flex-1" style={{ background: "var(--tf1-tf1-blue)" }} />
          <div className="flex-1 bg-white" />
          <div className="flex-1" style={{ background: "var(--tf1-tf1-red)" }} />
        </div>

        {/* Subtle glow */}
        <div
          className="absolute top-[-80px] right-[-80px] w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
          style={{ background: "var(--tf1-malibu)" }}
        />

        <div className="container max-w-7xl mx-auto px-4 py-20 md:py-32 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            {/* Logo wordmark */}
            <div className="flex items-center gap-3 mb-8">
              <div className="flex gap-1">
                <div className="w-3 h-10 rounded-sm" style={{ background: "var(--tf1-tf1-blue)" }} />
                <div className="w-3 h-10 rounded-sm bg-white" />
                <div className="w-3 h-10 rounded-sm" style={{ background: "var(--tf1-tf1-red)" }} />
              </div>
              <span className="text-2xl font-bold tracking-widest uppercase" style={{ letterSpacing: "0.2em" }}>
                Groupe TF1
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6" data-testid="hero-title">
              Votre programme TV,{" "}
              <span style={{ color: "var(--tf1-malibu)" }}>en un coup d'œil</span>
            </h1>
            <p className="text-xl text-white/80 mb-10 leading-relaxed">
              Films, séries, infos, sport… retrouvez tous les programmes des chaînes du Groupe TF1 et ne ratez plus rien.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                onClick={handleBrowseGuide}
                data-testid="hero-cta"
                className="text-base px-8 py-6 font-semibold shadow-xl hover:shadow-2xl transition-all"
                style={{ background: "var(--tf1-tf1-red)", color: "#fff", border: "none" }}
              >
                Parcourir les programmes
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={handleBrowseGuide}
                className="text-base px-8 py-6 font-semibold border-white/40 text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm"
              >
                Ce soir à la télé
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Quick Filters ─────────────────────────────────────────── */}
      <section className="py-12 bg-card border-b">
        <div className="container max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">Que voulez-vous regarder ?</h2>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {QUICK_FILTERS.map((filter) => (
              <motion.button
                key={filter.category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleQuickFilter(filter.category)}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl text-white font-semibold text-sm transition-all shadow-sm ${filter.color}`}
                data-testid={`quick-filter-${filter.label.toLowerCase()}`}
              >
                {filter.icon}
                <span>{filter.label}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Programs ─────────────────────────────────────── */}
      {featuredPrograms.length > 0 && (
        <section className="py-12">
          <div className="container max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">À la une ce soir</h2>
              <Button variant="ghost" onClick={handleBrowseGuide} className="text-primary font-medium">
                Voir tout →
              </Button>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-thin">
              {featuredPrograms.map((program, i) => (
                <motion.div
                  key={program.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="flex-none w-64 snap-start"
                >
                  <Card
                    className="overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/20 group h-full"
                    onClick={handleBrowseGuide}
                  >
                    <div className="relative aspect-video overflow-hidden bg-muted">
                      <img
                        src={program.imageUrl}
                        alt={program.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute top-2 left-2">
                        <Badge className="text-xs bg-primary/90 text-primary-foreground">À LA UNE</Badge>
                      </div>
                    </div>
                    <div className="p-3 space-y-1">
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider flex items-center gap-1">
                        <Television size={12} weight="fill" />
                        {program.channel}
                      </p>
                      <h3 className="font-semibold text-sm leading-tight line-clamp-2">{program.title}</h3>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground pt-1">
                        <Clock size={12} weight="bold" />
                        <span>{formatTime(program.startTime)}</span>
                        <span>·</span>
                        <span>{formatDuration(program.duration)}</span>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Channel Showcase ──────────────────────────────────────── */}
      <section className="py-12 bg-card border-t border-b">
        <div className="container max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">Nos chaînes</h2>
          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3">
            {TF1_GROUP_CHANNELS.map((channel) => {
              const style = CHANNEL_STYLES[channel] ?? { bg: "#1f2937", text: "#fff", border: "#6b7280", accent: "#9ca3af" };
              return (
                <motion.button
                  key={channel}
                  whileHover={{ scale: 1.07 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate(`/guide?channel=${encodeURIComponent(channel)}`)}
                  className="flex flex-col items-center justify-center gap-2 rounded-xl p-3 aspect-square text-center font-bold text-xs transition-all shadow-sm"
                  style={{ background: style.bg, color: style.text, borderBottom: `3px solid ${style.accent}` }}
                  title={channel}
                  data-testid={`channel-${channel.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <Television size={24} weight="fill" style={{ color: style.accent }} />
                  <span className="leading-tight">{channel}</span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Footer ────────────────────────────────────────────────── */}
      <footer className="mt-auto py-10 border-t bg-card">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Wordmark */}
            <div className="flex items-center gap-2">
              <div className="flex gap-0.5">
                <div className="w-2 h-7 rounded-sm" style={{ background: "var(--tf1-tf1-blue)" }} />
                <div className="w-2 h-7 rounded-sm bg-current opacity-10" />
                <div className="w-2 h-7 rounded-sm" style={{ background: "var(--tf1-tf1-red)" }} />
              </div>
              <span className="font-bold text-sm tracking-widest uppercase text-foreground/70">Groupe TF1</span>
            </div>

            {/* Links */}
            <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Lang */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="font-medium">🇫🇷 Français</span>
            </div>
          </div>

          <p className="text-center text-xs text-muted-foreground mt-6">
            © {new Date().getFullYear()} Groupe TF1 — Tous droits réservés
          </p>
        </div>
      </footer>
    </div>
  );
}
