import { formatINR, formatDate } from "@/lib/ledger-data";
import { projects, bankEntries } from "@/lib/ledger-data";
import { Card } from "@/components/ui/card";
import { Table, TableHeader, TableBody, TableRow, TableCell, TableHead } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "lucide-react";

export default function DashboardPage() {
  const project = projects[0]; // Sunrise Gardens
  const entries = bankEntries;

  // Calculate metrics
  const totalCollections = entries
    .filter((e) => e.status === 'matched')
    .reduce((sum, e) => sum + e.amount, 0);

  const totalDeposits = project?.totalAgreementValue ?? 0;
  const actualBalance = project?.totalReceived ?? 0;
  const shortfall = project?.shortfall ?? 0;
  const unmatched = entries.filter((e) => e.status === 'unmatched').length;
  const criticalExceptions = entries.filter((e) => e.status === 'wrong-account').length;

  return (
    <div className="space-y-6">
      {/* Metrics Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <h3 className="text-sm font-medium text-muted-foreground">Total Collections</h3>
          <p className="text-2xl font-bold">{formatINR(totalCollections)}</p>
        </Card>
        <Card>
          <h3 className="text-sm font-medium text-muted-foreground">Required Deposit</h3>
          <p className="text-2xl font-bold">{formatINR(totalDeposits)}</p>
        </Card>
        <Card>
          <h3 className="text-sm font-medium text-muted-foreground">Actual Balance</h3>
          <p className="text-2xl font-bold">{formatINR(actualBalance)}</p>
        </Card>
        <Card className="bg-red-500/10 border-red-500/20">
          <h3 className="text-sm font-medium text-muted-foreground">Shortfall</h3>
          <p className="text-2xl font-bold text-red-600">{formatINR(shortfall)}</p>
        </Card>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <h3 className="text-sm font-medium text-muted-foreground">Unmatched Entries</h3>
          <p className="text-2xl font-bold /60">{unmatched}</p>
          <Badge variant="secondary">{unmatched}</Badge>
        </Card>
        <Card className={criticalExceptions > 0 ? 'bg-amber-500/10 border-amber-500/20' : 'bg-green-500/10 border-green-500/20'}>
          <h3 className="text-sm font-medium text-muted-foreground">Critical Exceptions</h3>
          <p className="text-2xl font-bold {criticalExceptions > 0 ? 'text-amber-600' : 'text-green-600'}">
            {criticalExceptions}
          </p>
          <Badge variant={criticalExceptions > 0 ? 'secondary' : 'default'}>
            {criticalExceptions}
          </Badge>
        </Card>
        <Card>
          <h3 className="text-sm font-medium text-muted-foreground">Progress</h3>
          <p className="text-2xl font-bold">
            {project?.progressPercentage ?? 0}%
          </p>
        </Card>
        <Card>
          <h3 className="text-sm font-medium text-muted-foreground">Status</h3>
          <p className="text-2xl font-bold">Active</p>
        </Card>
      </div>

      {/* Bank Entries Table */}
      <Card>
        <h3 className="text-lg font-medium mb-4">Recent Bank Entries</h3>
        <Table>
          <TableHead>
            <TableRow>
              <TableHead>#</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHead>
          <TableBody>
            {entries.slice(0, 10).map((entry, i) => (
              <TableRow key={entry.id} className="hover:bg-muted/50">
                <TableCell className="font-medium">{entry.id}</TableCell>
                <TableCell>{formatDate(new Date(entry.date))}</TableCell>
                <TableCell>{formatINR(entry.amount)}</TableCell>
                <TableCell>
                  {entry.type === 'deposit' && <span className="text-sm">Deposit</span>}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={
                      entry.status === 'matched' ? 'default' :
                      entry.status === 'unmatched' ? 'secondary' :
                      entry.status === 'wrong-account' ? 'destructive' : 'outline'
                    }
                  >
                    {entry.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Button
                    size="icon"
                    className="p-1 rounded hover:bg-muted/20"
                    aria-label="View details"
                  >
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}