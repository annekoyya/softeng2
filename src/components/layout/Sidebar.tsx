// src/components/layout/Sidebar.tsx
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Clock,
  DollarSign,
  BarChart3,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";

// ── Nav structure with categories and sub-items ───────────────────────────────

interface NavSubItem {
  label: string;
  path: string;
}

interface NavCategory {
  label: string;
  icon: React.ElementType;
  path?: string;
  items?: NavSubItem[];
  roles?: string[];
}

const NAV_CATEGORIES: NavCategory[] = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    path: "/",
  },
  {
    label: "Employees",
    icon: Users,
    items: [
      { label: "View Employees", path: "/employees" },
      { label: "Archived Employees", path: "/archived-employees" },
    ],
  },
  {
    label: "Attendance",
    icon: Clock,
    items: [
      { label: "Overview", path: "/attendance?tab=overview" },
      { label: "Leave Requests", path: "/leave" },
      { label: "Overtime Requests", path: "/overtime" },
      { label: "Shift Schedule", path: "/attendance?tab=shifts" },
      { label: "Reports", path: "/attendance?tab=reports" },
      { label: "Holidays", path: "/holidays" },
    ],
  },
  {
    label: "Accounting",
    icon: DollarSign,
    items: [
      { label: "Payroll", path: "/payroll" },
      { label: "Generate Payslips", path: "/payroll?tab=payslips" },
      { label: "Process Bonuses", path: "/payroll?tab=bonuses" },
      { label: "Deductions", path: "/payroll?tab=deductions" },
      { label: "Year-end Tax", path: "/year-end-tax" },
    ],
    roles: ["Admin", "Accountant", "HR Manager"],
  },
  {
    label: "Performance",
    icon: BarChart3,
    items: [
      { label: "Performance Evaluations", path: "/performance" },
      { label: "Training Programs", path: "/training" },
      { label: "Salary Revisions", path: "/salary-revisions" },
    ],
  },
  {
    label: "Recruitment",
    icon: Briefcase,
    items: [
      { label: "Job Postings", path: "/recruitment" },
      { label: "Applicants", path: "/recruitment" },
      { label: "Interviews", path: "/recruitment" },
      { label: "Offers", path: "/recruitment" },
    ],
    roles: ["Admin", "HR Manager"],
  },
];

// ── Component ─────────────────────────────────────────────────────────────────

export function Sidebar() {
  const { pathname } = useLocation();
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState<string[]>(["Dashboard"]);

  const role = user?.role ?? "";

  const visibleCategories = NAV_CATEGORIES.filter(
    (cat) => !cat.roles || cat.roles.includes(role)
  );

  const toggleCategory = (label: string) => {
    setExpandedCategories((prev) =>
      prev.includes(label)
        ? prev.filter((l) => l !== label)
        : [...prev, label]
    );
  };

  const isPathActive = (path?: string) => {
    if (!path) return false;
    return pathname === path || pathname.startsWith(path);
  };

  const isCategoryActive = (category: NavCategory) => {
    if (category.path && isPathActive(category.path)) return true;
    if (category.items && category.items.some((item) => isPathActive(item.path))) {
      return true;
    }
    return false;
  };

  return (
    <aside
      className={cn(
        "flex flex-col border-r transition-all duration-300 select-none",
        "border-sidebar-border bg-sidebar text-sidebar-foreground",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Logo */}
      <div
        className={cn(
          "flex h-16 items-center border-b px-4 flex-shrink-0",
          "border-sidebar-border",
          collapsed ? "justify-center" : "justify-between"
        )}
      >
        {!collapsed && (
          <div>
            <p className="font-semibold text-sm text-sidebar-foreground leading-tight">
              Blue Lotus
            </p>
            <p className="text-xs opacity-70">HR Management</p>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0 flex-shrink-0 text-sidebar-foreground hover:bg-sidebar-accent"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-2 space-y-1">
        {visibleCategories.map((category) => {
          const Icon = category.icon;
          const isActive = isCategoryActive(category);
          const isExpanded = expandedCategories.includes(category.label);
          const hasSubItems = category.items && category.items.length > 0;

          return (
            <div key={category.label}>
              {/* Category Header */}
              {hasSubItems ? (
                <button
                  onClick={() => toggleCategory(category.label)}
                  className={cn(
                    "w-full flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-all",
                    isActive
                      ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-md"
                      : "text-sidebar-foreground hover:bg-sidebar-accent",
                    collapsed && "justify-center px-2"
                  )}
                  title={collapsed ? category.label : undefined}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {!collapsed && (
                    <>
                      <span className="flex-1 text-left">{category.label}</span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 shrink-0 transition-transform",
                          isExpanded && "rotate-180"
                        )}
                      />
                    </>
                  )}
                </button>
              ) : (
                <Link
                  to={category.path || "/"}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-all",
                    isActive
                      ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-md"
                      : "text-sidebar-foreground hover:bg-sidebar-accent",
                    collapsed && "justify-center px-2"
                  )}
                  title={collapsed ? category.label : undefined}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {!collapsed && <span>{category.label}</span>}
                </Link>
              )}

              {/* Sub-items */}
              {hasSubItems && isExpanded && !collapsed && category.items && (
                <div className="ml-2 mt-1 space-y-0.5 border-l border-sidebar-border/30 pl-2">
                  {category.items.map((item) => {
                    const isSubActive = isPathActive(item.path);
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        className={cn(
                          "flex items-center gap-3 rounded-md px-3 py-1.5 text-xs font-medium transition-all",
                          isSubActive
                            ? "bg-sidebar-primary/20 text-sidebar-foreground font-semibold"
                            : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/50"
                        )}
                      >
                        <div className="h-1.5 w-1.5 rounded-full bg-current" />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* User info + Logout */}
      <div className="border-t border-sidebar-border p-2 flex-shrink-0">
        {!collapsed && user && (
          <div className="mb-1 px-3 py-2">
            <p className="text-sm font-medium text-sidebar-foreground truncate">
              {user.name}
            </p>
            <p className="text-xs opacity-70">{user.role}</p>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          className={cn(
            "w-full text-sidebar-foreground hover:bg-sidebar-accent",
            collapsed ? "justify-center px-2" : "justify-start gap-3"
          )}
          onClick={logout}
          title={collapsed ? "Logout" : undefined}
        >
          <LogOut className="h-4 w-4 shrink-0" />
          {!collapsed && <span>Logout</span>}
        </Button>
      </div>
    </aside>
  );
}