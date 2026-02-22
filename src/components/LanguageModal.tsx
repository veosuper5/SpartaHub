import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useLanguage, Lang } from "@/contexts/LanguageContext";

const languages: { code: Lang; label: string; flag: string }[] = [
  { code: "pt", label: "Português (BR)", flag: "🇧🇷" },
  { code: "en", label: "English", flag: "🇺🇸" },
  { code: "es", label: "Español", flag: "🇪🇸" },
];

const LanguageModal = ({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) => {
  const { lang, setLang, t } = useLanguage();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[360px] bg-card border-border/40">
        <DialogHeader>
          <DialogTitle>{t.langModalTitle[lang]}</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-2 mt-2">
          {languages.map((l) => (
            <button
              key={l.code}
              onClick={() => { setLang(l.code); onOpenChange(false); }}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                lang === l.code
                  ? "bg-primary/20 text-foreground border border-primary/40"
                  : "hover:bg-muted/60 text-muted-foreground border border-transparent"
              }`}
            >
              <span className="text-xl">{l.flag}</span>
              {l.label}
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LanguageModal;
