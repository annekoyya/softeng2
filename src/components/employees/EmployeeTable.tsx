import { Employee } from '@/types/employee';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Eye, Edit, Trash2, Archive, RotateCcw } from 'lucide-react';

interface EmployeeTableProps {
  employees: Employee[];
  onView?: (employee: Employee) => void;
  onEdit?: (employee: Employee) => void;
  onDelete?: (employee: Employee) => void;
  onArchive?: (employee: Employee) => void;
  onRestore?: (employee: Employee) => void;
  showArchived?: boolean;
}

export function EmployeeTable({
  employees,
  onView,
  onEdit,
  onDelete,
  onArchive,
  onRestore,
  // showArchived = false,
}: EmployeeTableProps) {
  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      active: 'bg-green-100 text-green-800',
      on_leave: 'bg-yellow-100 text-yellow-800',
      suspended: 'bg-orange-100 text-orange-800',
      terminated: 'bg-red-100 text-red-800',
    };
    return (
      <Badge className={variants[status] || 'bg-gray-100 text-gray-800'}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const getEmploymentTypeBadge = (type: string) => {
    const variants: Record<string, string> = {
      regular: 'bg-blue-100 text-blue-800',
      probationary: 'bg-purple-100 text-purple-800',
      contractual: 'bg-cyan-100 text-cyan-800',
      part_time: 'bg-indigo-100 text-indigo-800',
      intern: 'bg-pink-100 text-pink-800',
    };
    return (
      <Badge variant="outline" className={variants[type]}>
        {type.charAt(0).toUpperCase() + type.slice(1).replace('_', ' ')}
      </Badge>
    );
  };

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Department</TableHead>
            <TableHead>Position</TableHead>
            <TableHead>Employment Type</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Start Date</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {employees.length === 0 ? (
            <TableRow>
              <TableCell colSpan={9} className="text-center text-gray-500">
                No employees found
              </TableCell>
            </TableRow>
          ) : (
            employees.map((employee) => (
              <TableRow key={employee.id}>
                <TableCell className="font-medium">{employee.id}</TableCell>
                <TableCell>
                  {employee.full_name || `${employee.first_name} ${employee.last_name}`}
                </TableCell>
                <TableCell>{employee.email}</TableCell>
                <TableCell>{employee.department}</TableCell>
                <TableCell>{employee.job_category}</TableCell>
                <TableCell>{getEmploymentTypeBadge(employee.employment_type)}</TableCell>
                <TableCell>{getStatusBadge(employee.status)}</TableCell>
                <TableCell>{employee.start_date}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    {onView && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onView(employee)}
                        title="View Details"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                    )}
                    {onEdit && !employee.deleted_at && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onEdit(employee)}
                        title="Edit"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                    )}
                    {onArchive && !employee.deleted_at && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onArchive(employee)}
                        title="Archive"
                        className="text-yellow-600 hover:text-yellow-700"
                      >
                        <Archive className="h-4 w-4" />
                      </Button>
                    )}
                    {onRestore && employee.deleted_at && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onRestore(employee)}
                        title="Restore"
                        className="text-green-600 hover:text-green-700"
                      >
                        <RotateCcw className="h-4 w-4" />
                      </Button>
                    )}
                    {onDelete && employee.deleted_at && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDelete(employee)}
                        title="Permanently Delete"
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}