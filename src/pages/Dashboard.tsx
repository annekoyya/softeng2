// src/pages/Dashboard.tsx
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { authFetch } from "@/hooks/api";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Users, CheckCircle, XCircle, Briefcase,
  TrendingUp, Clock, BookOpen,
} from "lucide-react";

// ── Types ─────────────────────────────────────────────────────────────────────

interface DashboardStats {
  total_employees: number;
  present_today: number;
  absent_today: number;
  pending_leaves: number;
  pending_overtime: number;
  total_payroll_this_month: number;
  open_jobs: number;
  weekly_attendance: Array<{ day: string; present: number }>;
  recent_leave_requests: Array<{
    id: number;
    employee_name: string;
    leave_type: string;
    status: string;
    start_date: string;
    end_date: string;
  }>;
  upcoming_training: Array<{
    id: number;
    course_name: string;
    scheduled_date: string;
    instructor: string;
  }>;
}

// ── Stat Card ─────────────────────────────────────────────────────────────────

function StatCard({
  icon: Icon,
  label,
  value,
  sub,
  color,
  href,
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  sub?: string;
  color: string;
  href?: string;
}) {
  const inner = (
    <div className="rounded-lg border border-border/60 bg-card p-4 flex items-center gap-4 hover:border-border transition-colors">
      <div
        className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${color}`}
      >
        <Icon style={{ width: 24, height: 24 }} />
      </div>
      <div>
        <p className="text-2xl font-semibold leading-none">{value}</p>
        {sub && <p className="text-xs text-muted-foreground mt-1">{sub}</p>}
        <p className="text-sm text-muted-foreground mt-1">{label}</p>
      </div>
    </div>
  );

  return href ? <a href={href} className="block">{inner}</a> : <div>{inner}</div>;
}

// ── Dashboard ─────────────────────────────────────────────────────────────────

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    authFetch("/api/dashboard/stats")
      .then((r) => r.json())
      .then(setStats)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 18) return "Good afternoon";
    return "Good evening";
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="space-y-6 animate-pulse">
          <div className="h-8 w-48 bg-muted rounded" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {Array(4)
              .fill(0)
              .map((_, i) => (
                <div key={i} className="h-24 bg-muted rounded-lg" />
              ))}
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const getStatusBadgeColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "bg-amber-100 text-amber-800";
      case "approved":
        return "bg-emerald-100 text-emerald-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Greeting */}
        <div>
          <h1 className="text-3xl font-semibold">
            {greeting()}, {user?.name?.split(" ")[0]} 👋
          </h1>
          <p className="text-muted-foreground mt-1">
            {new Date().toLocaleDateString("en-US", { dateStyle: "full" })}
          </p>
        </div>

        {/* Stat Cards - 4 columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            icon={Users}
            label="Total Employees"
            value={stats?.total_employees ?? "—"}
            color="bg-blue-100 text-blue-600"
            href="/employees"
          />
          <StatCard
            icon={CheckCircle}
            label="Present Today"
            value={stats?.present_today ?? "—"}
            sub={stats ? `of ${stats.total_employees}` : undefined}
            color="bg-emerald-100 text-emerald-600"
            href="/attendance"
          />
          <StatCard
            icon={XCircle}
            label="Absent Today"
            value={stats?.absent_today ?? "—"}
            color="bg-red-100 text-red-600"
            href="/attendance"
          />
          <StatCard
            icon={Briefcase}
            label="Open Vacancies"
            value={stats?.open_jobs ?? "—"}
            color="bg-violet-100 text-violet-600"
            href="/recruitment"
          />
        </div>

        {/* Charts and Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Weekly Attendance Chart */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Weekly Attendance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between gap-2 h-40">
                {stats?.weekly_attendance?.map((item, idx) => {
                  const maxPresent =
                    Math.max(...(stats?.weekly_attendance?.map((w) => w.present) || [1])) || 1;
                  const heightPercent = (item.present / maxPresent) * 100;
                  return (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                      <div
                        className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-md transition-all hover:opacity-80"
                        style={{ height: `${Math.max(heightPercent, 10)}%` }}
                      />
                      <span className="text-xs font-medium text-muted-foreground">
                        {item.day}
                      </span>
                      <span className="text-xs text-foreground font-semibold">
                        {item.present}
                      </span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Training Programs */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Upcoming Training
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {stats?.upcoming_training && stats.upcoming_training.length > 0 ? (
                  stats.upcoming_training.map((training) => (
                    <div key={training.id} className="p-2 rounded-lg border border-border/50">
                      <p className="font-medium text-sm">{training.course_name}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(training.scheduled_date).toLocaleDateString()}
                      </p>
                      <p className="text-xs text-muted-foreground">{training.instructor}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">No upcoming training</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Leave/Overtime Requests Panel */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Recent Leave & Overtime Requests
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {stats?.recent_leave_requests && stats.recent_leave_requests.length > 0 ? (
                stats.recent_leave_requests.map((request) => (
                  <div
                    key={request.id}
                    className="flex items-center justify-between p-3 rounded-lg border border-border/50"
                  >
                    <div className="flex-1">
                      <p className="font-medium text-sm">{request.employee_name}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {request.leave_type} · {new Date(request.start_date).toLocaleDateString()} to{" "}
                        {new Date(request.end_date).toLocaleDateString()}
                      </p>
                    </div>
                    <Badge className={`${getStatusBadgeColor(request.status)} border-0`}>
                      {request.status}
                    </Badge>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No pending requests</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}