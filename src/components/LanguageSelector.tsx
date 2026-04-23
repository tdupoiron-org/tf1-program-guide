import { useTranslation } from "react-i18next";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Globe } from "@phosphor-icons/react";

export function LanguageSelector() {
  const { i18n, t } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    localStorage.setItem("language", lng);
  };

  return (
    <Select value={i18n.language} onValueChange={changeLanguage}>
      <SelectTrigger className="w-[160px] h-11">
        <div className="flex items-center gap-2">
          <Globe size={16} weight="bold" />
          <SelectValue />
        </div>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="fr">
          <span className="flex items-center gap-2">
            <span>🇫🇷</span>
            {t("language.fr")}
          </span>
        </SelectItem>
        <SelectItem value="en">
          <span className="flex items-center gap-2">
            <span>🇬🇧</span>
            {t("language.en")}
          </span>
        </SelectItem>
        <SelectItem value="de">
          <span className="flex items-center gap-2">
            <span>🇩🇪</span>
            {t("language.de")}
          </span>
        </SelectItem>
      </SelectContent>
    </Select>
  );
}
