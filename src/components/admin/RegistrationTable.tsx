import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, ChevronLeft, ChevronRight } from "lucide-react";
import type { Registration } from "@/data/mockData";

interface RegistrationTableProps {
  data: Registration[];
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
  onViewDetail: (reg: Registration) => void;
}

const RegistrationTable = ({ data, page, pageSize, total, onPageChange, onViewDetail }: RegistrationTableProps) => {
  const totalPages = Math.ceil(total / pageSize);

  return (
    <div className="animate-fade-in">
      <div className="rounded-lg border bg-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-secondary/50">
              <TableHead className="font-semibold">ID</TableHead>
              <TableHead className="font-semibold">Full Name</TableHead>
              <TableHead className="font-semibold">Phone</TableHead>
              <TableHead className="font-semibold hidden md:table-cell">Email</TableHead>
              <TableHead className="font-semibold hidden lg:table-cell">Ward</TableHead>
              <TableHead className="font-semibold hidden lg:table-cell">Village</TableHead>
              <TableHead className="font-semibold hidden md:table-cell">Qualification</TableHead>
              <TableHead className="font-semibold hidden xl:table-cell">Skills</TableHead>
              <TableHead className="font-semibold text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((reg) => (
              <TableRow key={reg.id} className="hover:bg-secondary/30 transition-colors cursor-pointer" onClick={() => onViewDetail(reg)}>
                <TableCell className="font-mono text-xs text-muted-foreground">{reg.id}</TableCell>
                <TableCell className="font-medium">{reg.firstName} {reg.lastName}</TableCell>
                <TableCell className="text-sm">{reg.phone}</TableCell>
                <TableCell className="text-sm hidden md:table-cell">{reg.email}</TableCell>
                <TableCell className="text-sm hidden lg:table-cell">{reg.ward}</TableCell>
                <TableCell className="text-sm hidden lg:table-cell">{reg.village}</TableCell>
                <TableCell className="hidden md:table-cell">
                  <Badge variant="secondary" className="text-xs">{reg.qualification}</Badge>
                </TableCell>
                <TableCell className="hidden xl:table-cell">
                  <div className="flex gap-1 flex-wrap max-w-[200px]">
                    {reg.skills.slice(0, 2).map((s) => (
                      <Badge key={s} variant="outline" className="text-xs">{s}</Badge>
                    ))}
                    {reg.skills.length > 2 && <Badge variant="outline" className="text-xs">+{reg.skills.length - 2}</Badge>}
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); onViewDetail(reg); }} aria-label={`View ${reg.firstName} ${reg.lastName}`}>
                    <Eye className="w-4 h-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-4 text-sm">
        <p className="text-muted-foreground">
          Showing {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, total)} of {total} registrations
        </p>
        <div className="flex gap-1">
          <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => onPageChange(page - 1)} aria-label="Previous page">
            <ChevronLeft className="w-4 h-4" />
          </Button>
          {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
            let pageNum: number;
            if (totalPages <= 5) pageNum = i + 1;
            else if (page <= 3) pageNum = i + 1;
            else if (page >= totalPages - 2) pageNum = totalPages - 4 + i;
            else pageNum = page - 2 + i;
            return (
              <Button
                key={pageNum}
                variant={pageNum === page ? "default" : "outline"}
                size="sm"
                onClick={() => onPageChange(pageNum)}
                className="w-9"
              >
                {pageNum}
              </Button>
            );
          })}
          <Button variant="outline" size="sm" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)} aria-label="Next page">
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RegistrationTable;
