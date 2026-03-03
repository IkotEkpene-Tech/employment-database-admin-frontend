import { useState, useMemo, useEffect } from "react";
import { mockRegistrations } from "@/data/mockData";
import type { Registration } from "@/data/mockData";
import AdminSidebar from "@/components/admin/AdminSidebar";
import SearchBar from "@/components/admin/SearchBar";
import FilterBar from "@/components/admin/FilterBar";
import DownloadButton from "@/components/admin/DownloadButton";
import RegistrationTable from "@/components/admin/RegistrationTable";
import UserDetailModal from "@/components/admin/UserDetailModal";
import LoadingState from "@/components/admin/LoadingState";
import EmptyState from "@/components/admin/EmptyState";
import { Users } from "lucide-react";

interface DashboardProps {
  onLogout: () => void;
}

const PAGE_SIZE = 10;

const Dashboard = ({ onLogout }: DashboardProps) => {
  const [search, setSearch] = useState("");
  const [ward, setWard] = useState("all");
  const [village, setVillage] = useState("all");
  const [qualification, setQualification] = useState("all");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [selectedReg, setSelectedReg] = useState<Registration | null>(null);

  // Simulate initial loading
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(() => {
    return mockRegistrations.filter((r) => {
      const q = search.toLowerCase();
      const matchSearch = !q || `${r.firstName} ${r.lastName} ${r.ward} ${r.village} ${r.qualification}`.toLowerCase().includes(q);
      const matchWard = ward === "all" || r.ward === ward;
      const matchVillage = village === "all" || r.village === village;
      const matchQual = qualification === "all" || r.qualification === qualification;
      return matchSearch && matchWard && matchVillage && matchQual;
    });
  }, [search, ward, village, qualification]);

  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // Reset page when filters change
  useEffect(() => { setPage(1); }, [search, ward, village, qualification]);

  const resetFilters = () => {
    setSearch("");
    setWard("all");
    setVillage("all");
    setQualification("all");
  };

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar onLogout={onLogout} />

      <main className="flex-1 min-w-0">
        <div className="p-6 lg:p-8 max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="mb-6 animate-fade-in">
            <div className="flex items-center gap-3 mb-1">
              <Users className="w-5 h-5 text-accent" />
              <h1 className="font-display text-2xl font-bold">Registrations</h1>
            </div>
            <p className="text-muted-foreground text-sm">
              Manage and review all indigene registrations for Ikot Ekpene LGA
            </p>
          </div>

          {/* Stats Summary */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 animate-fade-in">
            {[
              { label: "Total Registrations", value: mockRegistrations.length },
              { label: "Verified", value: mockRegistrations.filter((r) => r.villageHeadVerified).length },
              { label: "Unemployed", value: mockRegistrations.filter((r) => r.employmentStatus === "Unemployed").length },
              { label: "Filtered Results", value: filtered.length },
            ].map((stat) => (
              <div key={stat.label} className="bg-card border rounded-lg p-4">
                <p className="text-xs text-muted-foreground font-medium">{stat.label}</p>
                <p className="text-2xl font-bold font-display text-foreground mt-1">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Toolbar */}
          <div className="space-y-4 mb-6 animate-fade-in">
            <div className="flex flex-wrap gap-3 items-center justify-between">
              <SearchBar value={search} onChange={setSearch} />
              <DownloadButton ward={ward} village={village} />
            </div>
            <FilterBar
              ward={ward}
              village={village}
              qualification={qualification}
              onWardChange={setWard}
              onVillageChange={setVillage}
              onQualificationChange={setQualification}
              onReset={resetFilters}
            />
          </div>

          {/* Content */}
          {loading ? (
            <LoadingState />
          ) : paginated.length === 0 ? (
            <EmptyState />
          ) : (
            <RegistrationTable
              data={paginated}
              page={page}
              pageSize={PAGE_SIZE}
              total={filtered.length}
              onPageChange={setPage}
              onViewDetail={setSelectedReg}
            />
          )}
        </div>
      </main>

      {/* User Detail Modal */}
      <UserDetailModal
        registration={selectedReg}
        open={!!selectedReg}
        onClose={() => setSelectedReg(null)}
      />
    </div>
  );
};

export default Dashboard;
