import { Button } from "@/components/ui/button";
import { MagnifyingGlass, Television } from "@phosphor-icons/react";

interface EmptyStateProps {
  onClearFilters: () => void;
}

export function EmptyState({ onClearFilters }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div className="bg-muted rounded-full p-6 mb-6">
        <Television size={64} weight="thin" className="text-muted-foreground" />
      </div>
      <h2 className="text-2xl font-semibold mb-2">Aucun programme trouvé</h2>
      <p className="text-muted-foreground mb-6 max-w-md">
        Aucun programme ne correspond à vos critères de recherche. Essayez d'ajuster vos filtres ou votre recherche.
      </p>
      <Button onClick={onClearFilters} variant="default">
        <MagnifyingGlass size={18} className="mr-2" weight="bold" />
        Réinitialiser les filtres
      </Button>
    </div>
  );
}
