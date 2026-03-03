import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";
import { wards, villagesByWard, qualifications } from "@/data/mockData";

interface FilterBarProps {
  ward: string;
  village: string;
  qualification: string;
  onWardChange: (v: string) => void;
  onVillageChange: (v: string) => void;
  onQualificationChange: (v: string) => void;
  onReset: () => void;
}

const FilterBar = ({ ward, village, qualification, onWardChange, onVillageChange, onQualificationChange, onReset }: FilterBarProps) => {
  const villages = ward && ward !== "all" ? villagesByWard[ward] || [] : [];

  return (
    <div className="flex flex-wrap gap-3 items-end">
      {/* Ward Filter */}
      <div className="min-w-[180px]">
        <label className="text-xs font-medium text-muted-foreground mb-1 block">Ward</label>
        <Select value={ward} onValueChange={(v) => { onWardChange(v); onVillageChange("all"); }}>
          <SelectTrigger aria-label="Filter by ward">
            <SelectValue placeholder="All Wards" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Wards</SelectItem>
            {wards.map((w) => (
              <SelectItem key={w} value={w}>{w}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Village Filter */}
      <div className="min-w-[180px]">
        <label className="text-xs font-medium text-muted-foreground mb-1 block">Village</label>
        <Select value={village} onValueChange={onVillageChange} disabled={!ward || ward === "all"}>
          <SelectTrigger aria-label="Filter by village">
            <SelectValue placeholder="All Villages" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Villages</SelectItem>
            {villages.map((v) => (
              <SelectItem key={v} value={v}>{v}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Qualification Filter */}
      <div className="min-w-[180px]">
        <label className="text-xs font-medium text-muted-foreground mb-1 block">Qualification</label>
        <Select value={qualification} onValueChange={onQualificationChange}>
          <SelectTrigger aria-label="Filter by qualification">
            <SelectValue placeholder="All Qualifications" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Qualifications</SelectItem>
            {qualifications.map((q) => (
              <SelectItem key={q} value={q}>{q}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Button variant="outline" size="sm" onClick={onReset} className="h-10" aria-label="Reset filters">
        <RotateCcw className="w-4 h-4 mr-1" /> Reset
      </Button>
    </div>
  );
};

export default FilterBar;
