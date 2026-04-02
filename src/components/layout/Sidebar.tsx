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
  ChevronDown,
  LogOut,
  CalendarDays,
  Menu,
  BookOpen,
  FileText
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";

// ── Nav structure with categories and sub-items ───────────────────────────────

interface NavSubItem {
  label: string;
  path: string;
  roles?: string[];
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
      { label: "Evaluations", path: "/performance" },
      { label: "Salary Revisions", path: "/salary-revisions", roles: ["Admin", "HR"] },
    ],
  },
  {
    label: "Training",
    icon: BookOpen,
    items: [
      { label: "My Courses", path: "/training" },
      { label: "Team Courses", path: "/training?tab=team", roles: ["Admin", "HR", "Manager"] },
      { label: "Course Catalog", path: "/training?tab=catalog", roles: ["Admin", "HR"] },
    ]
  },
  {
    label: "Recruitment",
    icon: Briefcase,
    path: "/recruitment",
    roles: ["Admin", "HR Manager", "Manager"],
  },
  {
    label: "Reports",
    icon: FileText,
    path: "/reports",
    roles: ["Admin", "Accountant", "HR"],
  }
];

export function Sidebar() {
  const { pathname, search } = useLocation();
  const currentPathWithSearch = pathname + search;
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState<string[]>(["Dashboard", "Employees"]);

  const role = user?.role || "Employee";

  // Filter categories by role
  const visibleCategories = NAV_CATEGORIES.filter((category) => {
    return !category.roles || category.roles.includes(role);
  });

  const isCategoryActive = (category: NavCategory) => {
    if (category.path && pathname === category.path) return true;
    if (category.items) {
      return category.items.some((item) => currentPathWithSearch.startsWith(item.path) || pathname.startsWith(item.path.split('?')[0]));
    }
    return false;
  };

  const isPathActive = (path: string) => {
    if (path.includes('?')) {
      return currentPathWithSearch === path;
    }
    return pathname === path;
  };

  const toggleCategory = (label: string) => {
    setExpandedCategories((prev) =>
      prev.includes(label) ? prev.filter((c) => c !== label) : [...prev, label]
    );
  };

  return (
    <aside
      className={cn(
        "flex h-screen flex-col border-r border-sidebar-border bg-sidebar transition-all duration-300",
        collapsed ? "w-[70px]" : "w-[260px]"
      )}
    >
      <div className="flex h-16 items-center justify-between px-4 border-b border-sidebar-border/50">
        {!collapsed && (
          <div className="flex items-center gap-2 font-display font-bold text-xl text-sidebar-primary-foreground tracking-tight">
            <div className="h-8 w-8 rounded-md bg-sidebar-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold">BL</span>
            </div>
            HR Harmony
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className="text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground ml-auto"
        >
          {collapsed ? (
            <Menu className="h-5 w-5" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {visibleCategories.map((category) => {
          const Icon = category.icon;
          const isActive = isCategoryActive(category);
          const isExpanded = expandedCategories.includes(category.label);

          // Filter subitems by role
          const visibleItems = category.items?.filter(item => !item.roles || item.roles.includes(role)) || [];
          const hasSubItems = visibleItems.length > 0;

          // Skip rendering if category has no items after filtering, and also no direct path
          if (!hasSubItems && !category.path) return null;

          return (
            <div key={category.label} className="mb-1">
              {hasSubItems ? (
                <button
                  onClick={() => toggleCategory(category.label)}
                  className={cn(
                    "w-full flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "text-sidebar-primary-foreground font-semibold"
                      : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    collapsed && "justify-center px-0"
                  )}
                  title={collapsed ? category.label : undefined}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  {!collapsed && (
                    <>
                      <span className="flex-1 text-left">{category.label}</span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 shrink-0 transition-transform opacity-70",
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
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-sidebar-primary text-primary-foreground font-semibold shadow-sm"
                      : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    collapsed && "justify-center px-0"
                  )}
                  title={collapsed ? category.label : undefined}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  {!collapsed && <span>{category.label}</span>}
                </Link>
              )}

              {hasSubItems && isExpanded && !collapsed && (
                <div className="ml-9 mt-1 space-y-1 relative before:absolute before:inset-y-0 before:-left-4 before:w-px before:bg-sidebar-border/60">
                  {visibleItems.map((item) => {
                    const isSubActive = isPathActive(item.path);
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        className={cn(
                          "block rounded-md px-3 py-1.5 text-sm transition-colors",
                          isSubActive
                            ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                            : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                        )}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div className="border-t border-sidebar-border/50 p-4 shrink-0">
        {!collapsed && user && (
          <div className="mb-3 px-1">
            <p className="text-sm font-semibold text-sidebar-primary-foreground truncate">
              {user.name}
            </p>
            <p className="text-xs text-sidebar-foreground/70 truncate">{user.role}</p>
          </div>
        )}
        <Button
          variant="ghost"
          className={cn(
            "w-full text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
            collapsed ? "justify-center px-0" : "justify-start gap-3"
          )}
          onClick={logout}
          title={collapsed ? "Logout" : undefined}
        >
          <LogOut className="h-5 w-5 shrink-0" />
          {!collapsed && <span>Log out</span>}
        </Button>
      </div>
    </aside>
  );
}