import { Loader2, Database } from "lucide-react";

const LoadingState = ({ message = "Loading registrations..." }: { message?: string }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 animate-fade-in" role="status" aria-label="Loading">
      <div className="relative mb-6">
        <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
          <Database className="w-7 h-7 text-primary" />
        </div>
        <Loader2 className="w-20 h-20 text-accent animate-spin absolute -top-2 -left-2" />
      </div>
      <div className="flex gap-1.5 mb-4">
        <span className="w-2 h-2 rounded-full bg-primary animate-pulse-dot" style={{ animationDelay: "0s" }} />
        <span className="w-2 h-2 rounded-full bg-primary animate-pulse-dot" style={{ animationDelay: "0.2s" }} />
        <span className="w-2 h-2 rounded-full bg-primary animate-pulse-dot" style={{ animationDelay: "0.4s" }} />
      </div>
      <p className="text-muted-foreground font-medium">{message}</p>
    </div>
  );
};

export default LoadingState;
