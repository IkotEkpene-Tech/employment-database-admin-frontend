import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CheckCircle, XCircle, User, GraduationCap, Briefcase, MapPin } from "lucide-react";
import type { Registration } from "@/data/mockData";

interface UserDetailModalProps {
  registration: Registration | null;
  open: boolean;
  onClose: () => void;
}

const UserDetailModal = ({ registration, open, onClose }: UserDetailModalProps) => {
  if (!registration) return null;
  const r = registration;

  const Section = ({ icon: Icon, title, children }: { icon: React.ElementType; title: string; children: React.ReactNode }) => (
    <div className="animate-fade-in">
      <div className="flex items-center gap-2 mb-3">
        <Icon className="w-4 h-4 text-accent" />
        <h4 className="font-semibold text-sm text-foreground">{title}</h4>
      </div>
      <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">{children}</div>
    </div>
  );

  const Field = ({ label, value }: { label: string; value?: string }) => (
    <div>
      <span className="text-muted-foreground text-xs">{label}</span>
      <p className="font-medium text-foreground">{value || "—"}</p>
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-xl flex items-center gap-3">
            {r.firstName} {r.middleName} {r.lastName}
            <Badge variant="outline" className="text-xs font-sans">{r.id}</Badge>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-5 mt-2">
          {/* Personal Information */}
          <Section icon={User} title="Personal Information">
            <Field label="Gender" value={r.gender} />
            <Field label="Date of Birth" value={r.dateOfBirth} />
            <Field label="Marital Status" value={r.maritalStatus} />
            <Field label="Phone" value={r.phone} />
            <Field label="Email" value={r.email} />
            <Field label="NIN" value={r.nin} />
            <Field label="Address" value={r.address} />
            <Field label="Registration Date" value={r.registrationDate} />
          </Section>

          <Separator />

          {/* Location */}
          <Section icon={MapPin} title="Location">
            <Field label="State of Origin" value={r.stateOfOrigin} />
            <Field label="LGA" value={r.lga} />
            <Field label="Ward" value={r.ward} />
            <Field label="Village" value={r.village} />
          </Section>

          <Separator />

          {/* Education & Skills */}
          <Section icon={GraduationCap} title="Education & Skills">
            <Field label="Qualification" value={r.qualification} />
            <div>
              <span className="text-muted-foreground text-xs">Skills</span>
              <div className="flex flex-wrap gap-1 mt-1">
                {r.skills.map((s) => (
                  <Badge key={s} variant="secondary" className="text-xs">{s}</Badge>
                ))}
              </div>
            </div>
          </Section>

          <Separator />

          {/* Employment & Verification */}
          <Section icon={Briefcase} title="Employment & Verification">
            <Field label="Employment Status" value={r.employmentStatus} />
            <Field label="Village Head" value={r.villageHeadName} />
            <div className="col-span-2">
              <span className="text-muted-foreground text-xs">Verification Status</span>
              <div className="flex items-center gap-2 mt-1">
                {r.villageHeadVerified ? (
                  <>
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium text-primary">Verified by Village Head</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-accent" />
                    <span className="text-sm font-medium text-accent">Pending Verification</span>
                  </>
                )}
              </div>
            </div>
          </Section>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default UserDetailModal;
