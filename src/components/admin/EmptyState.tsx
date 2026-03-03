import { FileX } from "lucide-react";

const EmptyState = ({ message = "No registrations found", description = "Try adjusting your filters or search criteria" }: { message?: string; description?: string }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 animate-fade-in" role="status">
      <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-5">
        <FileX className="w-9 h-9 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-1">{message}</h3>
      <p className="text-muted-foreground text-sm">{description}</p>
    </div>
  );
};

export default EmptyState;
