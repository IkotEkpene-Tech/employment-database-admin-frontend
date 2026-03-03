import { Download, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";

interface DownloadButtonProps {
  ward: string;
  village: string;
}

const DownloadButton = ({ ward, village }: DownloadButtonProps) => {
  const handleDownload = (format: string, scope: string) => {
    toast.success(`Downloading ${scope} data as ${format}`, {
      description: "Your file will be ready shortly.",
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="gap-2" aria-label="Download options">
          <Download className="w-4 h-4" />
          Download
          <ChevronDown className="w-3 h-3" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuItem onClick={() => handleDownload("CSV", "all")}>
          CSV — All Data
        </DropdownMenuItem>
        {ward && ward !== "all" && (
          <DropdownMenuItem onClick={() => handleDownload("CSV", `ward: ${ward}`)}>
            CSV — {ward}
          </DropdownMenuItem>
        )}
        {village && village !== "all" && (
          <DropdownMenuItem onClick={() => handleDownload("CSV", `village: ${village}`)}>
            CSV — {village}
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => handleDownload("PDF", "all")}>
          PDF — All Data
        </DropdownMenuItem>
        {ward && ward !== "all" && (
          <DropdownMenuItem onClick={() => handleDownload("PDF", `ward: ${ward}`)}>
            PDF — {ward}
          </DropdownMenuItem>
        )}
        {village && village !== "all" && (
          <DropdownMenuItem onClick={() => handleDownload("PDF", `village: ${village}`)}>
            PDF — {village}
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default DownloadButton;
