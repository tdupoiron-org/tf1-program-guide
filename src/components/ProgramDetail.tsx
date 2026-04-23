import { Program } from "@/lib/types";
import { useTranslation } from "react-i18next";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { getCategoryColor, formatTime, formatDuration, formatDate } from "@/lib/filters";
import { Television, Clock, Calendar, Users, Star } from "@phosphor-icons/react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface ProgramDetailProps {
  program: Program | null;
  open: boolean;
  onClose: () => void;
}

export function ProgramDetail({ program, open, onClose }: ProgramDetailProps) {
  const { t } = useTranslation();

  if (!program) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0 gap-0">
        <div className="relative">
          <div className="relative aspect-video w-full overflow-hidden bg-muted">
            <img
              src={program.imageUrl}
              alt={program.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            {program.isLive && (
              <div className="absolute top-4 left-4 flex items-center gap-2 bg-accent text-accent-foreground px-4 py-2 rounded-full text-sm font-medium">
                <div className="w-2.5 h-2.5 bg-white rounded-full animate-pulse-live" />
                {t("program.live")}
              </div>
            )}
          </div>
        </div>

        <ScrollArea className="max-h-[calc(90vh-300px)]">
          <div className="p-6 space-y-6">
            <DialogHeader>
              <div className="space-y-3">
                <Badge
                  variant="outline"
                  className={`${getCategoryColor(program.category)} border text-xs font-medium uppercase tracking-wider w-fit`}
                >
                  {t(`categories.${program.category}`)}
                </Badge>
                <DialogTitle className="text-3xl font-display leading-tight">
                  {program.title}
                </DialogTitle>
                {program.subtitle && (
                  <p className="text-lg text-muted-foreground">{program.subtitle}</p>
                )}
              </div>
            </DialogHeader>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex items-start gap-2">
                <Television size={20} weight="fill" className="text-primary mt-0.5" />
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wide">{t("program.channel")}</div>
                  <div className="font-medium">{program.channel}</div>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <Clock size={20} weight="fill" className="text-primary mt-0.5" />
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wide">{t("program.schedule")}</div>
                  <div className="font-medium">
                    {formatTime(program.startTime)} - {formatTime(program.endTime)}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <Calendar size={20} weight="fill" className="text-primary mt-0.5" />
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wide">{t("program.duration")}</div>
                  <div className="font-medium">{formatDuration(program.duration)}</div>
                </div>
              </div>

              {program.rating && (
                <div className="flex items-start gap-2">
                  <Star size={20} weight="fill" className="text-primary mt-0.5" />
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wide">{t("program.rating")}</div>
                    <div className="font-medium">{program.rating}</div>
                  </div>
                </div>
              )}
            </div>

            <Separator />

            <div className="space-y-3">
              <h3 className="font-semibold text-lg">{t("program.synopsis")}</h3>
              <p className="text-foreground/80 leading-relaxed">{program.description}</p>
            </div>

            {program.hosts && program.hosts.length > 0 && (
              <>
                <Separator />
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Users size={20} weight="fill" className="text-primary" />
                    <h3 className="font-semibold text-lg">{t("program.presentedBy")}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {program.hosts.map((host, index) => (
                      <Badge key={index} variant="secondary" className="text-sm px-3 py-1">
                        {host}
                      </Badge>
                    ))}
                  </div>
                </div>
              </>
            )}

            {program.cast && program.cast.length > 0 && (
              <>
                <Separator />
                <div className="space-y-3">
                  <h3 className="font-semibold text-lg">{t("program.cast")}</h3>
                  <div className="flex flex-wrap gap-2">
                    {program.cast.map((actor, index) => (
                      <Badge key={index} variant="secondary" className="text-sm px-3 py-1">
                        {actor}
                      </Badge>
                    ))}
                  </div>
                </div>
              </>
            )}

            <div className="pt-2 text-sm text-muted-foreground">
              {formatDate(program.startTime)}
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
