import { useMemo } from "react";
import { mockRegistrations, wards, qualifications, villagesByWard } from "@/data/mockData";
import AdminSidebar from "@/components/admin/AdminSidebar";
import AnalyticsChart from "@/components/admin/AnalyticsChart";
import { BarChart3, Users, CheckCircle, Briefcase } from "lucide-react";

interface AnalyticsProps {
  onLogout: () => void;
}

const Analytics = ({ onLogout }: AnalyticsProps) => {
  const wardData = useMemo(() => {
    return wards.map((w) => ({
      name: w.replace("Ikot Ekpene ", "").replace("Urban ", "U"),
      value: mockRegistrations.filter((r) => r.ward === w).length,
    }));
  }, []);

  const qualData = useMemo(() => {
    return qualifications
      .map((q) => ({ name: q, value: mockRegistrations.filter((r) => r.qualification === q).length }))
      .filter((d) => d.value > 0)
      .sort((a, b) => b.value - a.value);
  }, []);

  const villageData = useMemo(() => {
    const all: { name: string; value: number }[] = [];
    Object.values(villagesByWard).flat().forEach((v) => {
      const count = mockRegistrations.filter((r) => r.village === v).length;
      if (count > 0) all.push({ name: v.replace("Ikot ", "I."), value: count });
    });
    return all.sort((a, b) => b.value - a.value).slice(0, 12);
  }, []);

  const employmentData = useMemo(() => {
    const statuses = ["Unemployed", "Underemployed", "Seeking Better Opportunity"];
    return statuses.map((s) => ({
      name: s,
      value: mockRegistrations.filter((r) => r.employmentStatus === s).length,
    }));
  }, []);

  const stats = [
    { icon: Users, label: "Total Registrations", value: mockRegistrations.length },
    { icon: CheckCircle, label: "Verified", value: mockRegistrations.filter((r) => r.villageHeadVerified).length },
    { icon: Briefcase, label: "Unemployed", value: mockRegistrations.filter((r) => r.employmentStatus === "Unemployed").length },
    { icon: BarChart3, label: "Wards Covered", value: wards.length },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar onLogout={onLogout} />

      <main className="flex-1 min-w-0">
        <div className="p-6 lg:p-8 max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="mb-6 animate-fade-in">
            <div className="flex items-center gap-3 mb-1">
              <BarChart3 className="w-5 h-5 text-accent" />
              <h1 className="font-display text-2xl font-bold">Analytics</h1>
            </div>
            <p className="text-muted-foreground text-sm">
              Visual overview of registration data for Ikot Ekpene LGA
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 animate-fade-in">
            {stats.map((s) => (
              <div key={s.label} className="bg-card border rounded-lg p-5">
                <div className="flex items-center gap-2 mb-2">
                  <s.icon className="w-4 h-4 text-accent" />
                  <span className="text-xs text-muted-foreground font-medium">{s.label}</span>
                </div>
                <p className="text-3xl font-bold font-display">{s.value}</p>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid md:grid-cols-2 gap-6">
            <AnalyticsChart data={wardData} title="Registrations by Ward" type="bar" />
            <AnalyticsChart data={qualData} title="Registrations by Qualification" type="pie" />
            <AnalyticsChart data={villageData} title="Top Villages by Registration" type="bar" />
            <AnalyticsChart data={employmentData} title="Employment Status" type="pie" />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Analytics;
