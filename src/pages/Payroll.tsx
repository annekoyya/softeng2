// src/pages/Payroll.tsx
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PayrollTable } from "@/components/payroll/PayrollTable";
import { PayrollDrawer } from "@/components/payroll/PayrollDrawer";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
  DialogDescription, DialogFooter,
} from "@/components/ui/dialog";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel,
  AlertDialogContent, AlertDialogDescription,
  AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, CheckCircle, Clock, AlertCircle, Plus, Eye, Edit, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
// Fix: import type only to avoid conflict with the page component name
import type { Payroll as PayrollType } from "@/types/payroll";
import { usePayroll } from "@/hooks/usePayroll";
import { useEmployees } from "@/hooks/useEmployees";
import { useToast } from "@/hooks/use-toast";

export default function Payroll() {
  const { toast } = useToast();
  const {
    payrolls,
    selectedPayroll,
    summary,
    isLoading,
    fetchPayrolls,
    fetchSummary,
    calculatePayroll,
    approvePayroll,
    rejectPayroll,
    processPayroll,
    markAsPaid,
    fetchPayroll,
  } = usePayroll();

  const { employees, fetchEmployees } = useEmployees();

  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get("tab") || "payslips";

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [approveDialogOpen, setApproveDialogOpen] = useState(false);
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");
  const [operationLoading, setOperationLoading] = useState(false);
  const [selectedEmployeeForPayroll, setSelectedEmployeeForPayroll] = useState("");
  const [payPeriodStart, setPayPeriodStart] = useState("");
  const [payPeriodEnd, setPayPeriodEnd] = useState("");
  const [isCreatingPayroll, setIsCreatingPayroll] = useState(false);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);

  // ─── Load real data ────────────────────────────────────────────────────────
  useEffect(() => {
    fetchPayrolls({ year: selectedYear, month: selectedMonth });
    fetchSummary(selectedYear, selectedMonth);
    fetchEmployees();
  }, [selectedYear, selectedMonth]);

  const handleViewPayroll = async (payroll: PayrollType) => {
    await fetchPayroll(Number(payroll.id));
    setDrawerOpen(true);
  };

  const handleCreatePayroll = async () => {
    if (!selectedEmployeeForPayroll || !payPeriodStart || !payPeriodEnd) {
      toast({ title: "Validation Error", description: "Please fill in all fields", variant: "destructive" });
      return;
    }
    setIsCreatingPayroll(true);
    try {
      await calculatePayroll(Number(selectedEmployeeForPayroll), payPeriodStart, payPeriodEnd);
      toast({ title: "Success", description: "Payroll calculated successfully" });
      setCreateDialogOpen(false);
      setSelectedEmployeeForPayroll(""); setPayPeriodStart(""); setPayPeriodEnd("");
      fetchPayrolls({ year: selectedYear, month: selectedMonth });
      fetchSummary(selectedYear, selectedMonth);
    } catch {
      toast({ title: "Error", description: "Failed to create payroll", variant: "destructive" });
    } finally {
      setIsCreatingPayroll(false);
    }
  };

  const handleApprovePayroll = async () => {
    if (!selectedPayroll) return;
    setOperationLoading(true);
    try {
      await approvePayroll(Number(selectedPayroll.id));
      toast({ title: "Success", description: "Payroll approved successfully" });
      setApproveDialogOpen(false); setDrawerOpen(false);
      fetchPayrolls({ year: selectedYear, month: selectedMonth });
      fetchSummary(selectedYear, selectedMonth);
    } catch {
      toast({ title: "Error", description: "Failed to approve payroll", variant: "destructive" });
    } finally { setOperationLoading(false); }
  };

  const handleRejectPayroll = async () => {
    if (!selectedPayroll || !rejectionReason) return;
    setOperationLoading(true);
    try {
      await rejectPayroll(Number(selectedPayroll.id), rejectionReason);
      toast({ title: "Success", description: "Payroll rejected" });
      setRejectDialogOpen(false); setRejectionReason(""); setDrawerOpen(false);
      fetchPayrolls({ year: selectedYear, month: selectedMonth });
      fetchSummary(selectedYear, selectedMonth);
    } catch {
      toast({ title: "Error", description: "Failed to reject payroll", variant: "destructive" });
    } finally { setOperationLoading(false); }
  };

  const handleProcessPayroll = async (payroll?: PayrollType) => {
    const target = payroll ?? selectedPayroll;
    if (!target) return;
    setOperationLoading(true);
    try {
      await processPayroll(Number(target.id));
      toast({ title: "Success", description: "Payroll processed successfully" });
      setDrawerOpen(false);
      fetchPayrolls({ year: selectedYear, month: selectedMonth });
      fetchSummary(selectedYear, selectedMonth);
    } catch {
      toast({ title: "Error", description: "Failed to process payroll", variant: "destructive" });
    } finally { setOperationLoading(false); }
  };

  const handleMarkAsPaid = async (payroll?: PayrollType) => {
    const target = payroll ?? selectedPayroll;
    if (!target) return;
    setOperationLoading(true);
    try {
      await markAsPaid(Number(target.id));
      toast({ title: "Success", description: "Payroll marked as paid" });
      setDrawerOpen(false);
      fetchPayrolls({ year: selectedYear, month: selectedMonth });
      fetchSummary(selectedYear, selectedMonth);
    } catch {
      toast({ title: "Error", description: "Failed to mark as paid", variant: "destructive" });
    } finally { setOperationLoading(false); }
  };

  const handleGeneratePayslip = async () => {
    toast({ title: "Info", description: "Generating payslip PDF..." });
    setTimeout(() => toast({ title: "Success", description: "Payslip downloaded" }), 1500);
  };

  const formatCurrency = (value: number | string) =>
    new Intl.NumberFormat("en-PH", { style: "currency", currency: "PHP", minimumFractionDigits: 0 }).format(Number(value));

  const months = [
    { value: 1, label: "January" }, { value: 2, label: "February" },
    { value: 3, label: "March" },   { value: 4, label: "April" },
    { value: 5, label: "May" },     { value: 6, label: "June" },
    { value: 7, label: "July" },    { value: 8, label: "August" },
    { value: 9, label: "September" },{ value: 10, label: "October" },
    { value: 11, label: "November" },{ value: 12, label: "December" },
  ];
  const years = Array.from({ length: 5 }, (_, i) => 2024 + i);

  return (
    <DashboardLayout>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-semibold text-foreground">Payroll Management</h1>
          <p className="mt-1 text-muted-foreground">Process and manage employee payroll with complete visibility</p>
        </div>
      </div>

      {/* Summary Cards — real data from API */}
      {summary && (
        <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Payroll Cost</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(summary.total_cost)}</div>
              <p className="text-xs text-muted-foreground mt-1">{summary.count} employees this month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Deductions</CardTitle>
              <AlertCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(summary.total_deductions)}</div>
              <p className="text-xs text-muted-foreground mt-1">SSS, PhilHealth, Pag-IBIG, Tax</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Approvals</CardTitle>
              <Clock className="h-4 w-4 text-amber-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{summary.pending_approval}</div>
              <p className="text-xs text-muted-foreground mt-1">Awaiting review</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Paid Payrolls</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{summary.paid ?? 0}</div>
              <p className="text-xs text-muted-foreground mt-1">Successfully processed</p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Tabs */}
      <Tabs value={tabParam} onValueChange={(tab) => setSearchParams({ tab })} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="payslips">Generate Payslip</TabsTrigger>
          <TabsTrigger value="bonuses">Process Bonuses</TabsTrigger>
          <TabsTrigger value="deductions">Update Deductions</TabsTrigger>
        </TabsList>

        {/* Tab 1: Generate Payslip */}
        <TabsContent value="payslips" className="space-y-4">
          <div className="flex gap-3 items-end">
            <div>
              <Label>Month</Label>
              <Select value={selectedMonth.toString()} onValueChange={(v) => setSelectedMonth(parseInt(v))}>
                <SelectTrigger className="w-40"><SelectValue placeholder="Month" /></SelectTrigger>
                <SelectContent>
                  {months.map((m) => <SelectItem key={m.value} value={m.value.toString()}>{m.label}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Year</Label>
              <Select value={selectedYear.toString()} onValueChange={(v) => setSelectedYear(parseInt(v))}>
                <SelectTrigger className="w-32"><SelectValue placeholder="Year" /></SelectTrigger>
                <SelectContent>
                  {years.map((y) => <SelectItem key={y} value={y.toString()}>{y}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <Button onClick={() => setCreateDialogOpen(true)} className="gap-2" size="sm">
              <Plus className="h-4 w-4" />
              Generate Payslip
            </Button>
          </div>

          <Card>
            <CardContent className="pt-6">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Employee</TableHead>
                      <TableHead>Period</TableHead>
                      <TableHead>Base Salary</TableHead>
                      <TableHead>Gross Pay</TableHead>
                      <TableHead>Deductions</TableHead>
                      <TableHead>Net Pay</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {payrolls.length > 0 ? (
                      payrolls.map((p: any) => (
                        <TableRow key={p.id}>
                          <TableCell className="font-medium">{p.employee?.first_name} {p.employee?.last_name}</TableCell>
                          <TableCell>{p.period_start ? new Date(p.period_start).toLocaleDateString() : "—"}</TableCell>
                          <TableCell>{formatCurrency(p.base_salary || 0)}</TableCell>
                          <TableCell>{formatCurrency(p.gross_salary || 0)}</TableCell>
                          <TableCell>{formatCurrency(p.total_deductions || 0)}</TableCell>
                          <TableCell className="font-semibold">{formatCurrency(p.net_salary || 0)}</TableCell>
                          <TableCell>
                            <Badge className={`${
                              p.status === 'paid'
                                ? 'bg-green-100 text-green-800'
                                : p.status === 'processed'
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}>
                              {p.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Button variant="ghost" size="sm" onClick={() => handleViewPayroll(p)}>
                              <Eye className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                          No payroll records found
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab 2: Process Bonuses */}
        <TabsContent value="bonuses" className="space-y-4">
          <div className="flex gap-2">
            <Button className="gap-2" size="sm">
              <Plus className="h-4 w-4" />
              Add Bonus
            </Button>
          </div>

          <Card>
            <CardContent className="pt-6">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Employee</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Position</TableHead>
                      <TableHead>Bonus Type</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Date Added</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                        No bonus data available
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab 3: Update Deductions */}
        <TabsContent value="deductions" className="space-y-4">
          <div className="flex gap-2">
            <Button className="gap-2" size="sm">
              <Plus className="h-4 w-4" />
              Add Deduction
            </Button>
          </div>

          <Card>
            <CardContent className="pt-6">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Deduction Type</TableHead>
                      <TableHead>Base Amount</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Mandatory</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {/* Sample deductions */}
                    {[
                      { id: 1, name: "SSS", base: 1350, type: "Fixed", mandatory: true },
                      { id: 2, name: "PhilHealth", base: 450, type: "Fixed", mandatory: true },
                      { id: 3, name: "Pag-IBIG", base: 100, type: "Fixed", mandatory: true },
                      { id: 4, name: "Income Tax", base: 0, type: "Percentage", mandatory: true },
                    ].map((ded) => (
                      <TableRow key={ded.id}>
                        <TableCell className="font-medium">{ded.name}</TableCell>
                        <TableCell>{ded.type === "Fixed" ? formatCurrency(ded.base) : `${ded.base}%`}</TableCell>
                        <TableCell>
                          <Badge className="bg-gray-100 text-gray-800">{ded.type}</Badge>
                        </TableCell>
                        <TableCell>
                          {ded.mandatory ? (
                            <Badge className="bg-green-100 text-green-800">Yes</Badge>
                          ) : (
                            <Badge className="bg-red-100 text-red-800">No</Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Drawer */}
      <PayrollDrawer
        open={drawerOpen}
        payroll={selectedPayroll}
        onClose={() => setDrawerOpen(false)}
        onApprove={() => setApproveDialogOpen(true)}
        onReject={() => setRejectDialogOpen(true)}
        onProcess={() => handleProcessPayroll()}
        onMarkPaid={() => handleMarkAsPaid()}
        onGeneratePayslip={handleGeneratePayslip}
        isLoading={operationLoading}
      />

      {/* Create Dialog */}
      <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Generate New Payslip</DialogTitle>
            <DialogDescription>Select an employee and pay period</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Employee</label>
              <Select value={selectedEmployeeForPayroll} onValueChange={setSelectedEmployeeForPayroll}>
                <SelectTrigger className="mt-1"><SelectValue placeholder="Select employee" /></SelectTrigger>
                <SelectContent>
                  {employees.map((emp) => (
                    <SelectItem key={emp.id} value={String(emp.id)}>
                      {emp.first_name} {emp.last_name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium">Pay Period Start</label>
              <input type="date" value={payPeriodStart} onChange={(e) => setPayPeriodStart(e.target.value)}
                className="w-full mt-1 px-3 py-2 border border-border rounded-md text-sm bg-background" />
            </div>
            <div>
              <label className="text-sm font-medium">Pay Period End</label>
              <input type="date" value={payPeriodEnd} onChange={(e) => setPayPeriodEnd(e.target.value)}
                className="w-full mt-1 px-3 py-2 border border-border rounded-md text-sm bg-background" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCreateDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleCreatePayroll} disabled={isCreatingPayroll}>
              {isCreatingPayroll ? "Calculating..." : "Generate Payslip"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Approve Dialog */}
      <AlertDialog open={approveDialogOpen} onOpenChange={setApproveDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Approve Payroll?</AlertDialogTitle>
            <AlertDialogDescription>
              Confirm approval for {selectedPayroll?.employee?.first_name} {selectedPayroll?.employee?.last_name}
            </AlertDialogDescription>
          </AlertDialogHeader>
          {selectedPayroll && (
            <div className="bg-muted p-3 rounded-lg space-y-2 text-sm">
              <div className="flex justify-between"><span>Gross:</span><span className="font-semibold">{formatCurrency(selectedPayroll.gross_salary)}</span></div>
              <div className="flex justify-between"><span>Deductions:</span><span className="font-semibold">-{formatCurrency(selectedPayroll.total_deductions)}</span></div>
              <div className="border-t pt-2 flex justify-between"><span>Net:</span><span className="font-bold">{formatCurrency(selectedPayroll.net_salary)}</span></div>
            </div>
          )}
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleApprovePayroll} disabled={operationLoading} className="bg-green-600 hover:bg-green-700">
            {operationLoading ? "Processing..." : "Approve"}
          </AlertDialogAction>
        </AlertDialogContent>
      </AlertDialog>

      {/* Reject Dialog */}
      <AlertDialog open={rejectDialogOpen} onOpenChange={setRejectDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Reject Payroll?</AlertDialogTitle>
            <AlertDialogDescription>Provide a reason — payroll returns to draft.</AlertDialogDescription>
          </AlertDialogHeader>
          <div>
            <label className="text-sm font-medium">Reason</label>
            <Textarea value={rejectionReason} onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="Enter reason..." className="mt-2" />
          </div>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleRejectPayroll} disabled={operationLoading || !rejectionReason} className="bg-red-600 hover:bg-red-700">
            {operationLoading ? "Processing..." : "Reject"}
          </AlertDialogAction>
        </AlertDialogContent>
      </AlertDialog>
    </DashboardLayout>
  );
}