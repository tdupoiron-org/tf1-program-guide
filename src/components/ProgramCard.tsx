import { Program } from "@/lib/types";
import { useTranslation } from "react-i18next";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getCategoryColor, formatTime, formatDuration } from "@/lib/filters";
import { Television, Clock } from "@phosphor-icons/react";
import { motion } from "framer-motion";

interface ProgramCardProps {
  program: Program;
  onClick: () => void;
}

export function ProgramCard({ program, onClick }: ProgramCardProps) {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -4 }}
    >
      <Card
        className="overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/20 group"
        onClick={onClick}
      >
        <div className="relative aspect-video overflow-hidden bg-muted">
          <img
            src={program.imageUrl}
            alt={program.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {program.isLive && (
            <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-medium">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse-live" />
              {t("program.live")}
            </div>
          )}
          {program.isFeatured && (
            <div className="absolute top-3 right-3 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
              {t("program.featured")}
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        <div className="p-4 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <Badge variant="outline" className={`${getCategoryColor(program.category)} border text-xs font-medium uppercase tracking-wider`}>
              {t(`categories.${program.category}`)}
            </Badge>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Television size={14} weight="fill" />
              <span className="font-medium">{program.channel}</span>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg leading-tight line-clamp-2 group-hover:text-primary transition-colors">
              {program.title}
            </h3>
            {program.subtitle && (
              <p className="text-sm text-muted-foreground mt-1">{program.subtitle}</p>
            )}
          </div>

          <p className="text-sm text-foreground/80 line-clamp-2 leading-relaxed">
            {program.description}
          </p>

          <div className="flex items-center justify-between pt-2 border-t">
            <div className="flex items-center gap-1.5 text-sm font-medium text-foreground">
              <Clock size={16} weight="bold" />
              <span>{formatTime(program.startTime)}</span>
            </div>
            <span className="text-sm text-muted-foreground">
              {formatDuration(program.duration)}
            </span>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
