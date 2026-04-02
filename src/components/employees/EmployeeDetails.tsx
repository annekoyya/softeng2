import { Employee } from '@/types/employee';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Calendar, Mail, Phone, MapPin, Briefcase, DollarSign, User } from 'lucide-react';

interface EmployeeDetailsProps {
  employee: Employee;
  onClose?: () => void;
}

export function EmployeeDetails({ employee, onClose }: EmployeeDetailsProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'on_leave': return 'bg-yellow-100 text-yellow-800';
      case 'suspended': return 'bg-orange-100 text-orange-800';
      case 'terminated': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getEmploymentTypeLabel = (type: string) => {
    switch (type) {
      case 'regular': return 'Regular';
      case 'probationary': return 'Probationary';
      case 'contractual': return 'Contractual';
      case 'part_time': return 'Part-time';
      case 'intern': return 'Intern';
      default: return type;
    }
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader className="relative">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-4">
            <Avatar className="h-20 w-20">
              {employee.photo_path && (
                <AvatarImage src={employee.photo_path} alt={employee.full_name || `${employee.first_name} ${employee.last_name}`} />
              )}
              <AvatarFallback>
                {employee.first_name?.[0]}{employee.last_name?.[0]}
              </AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-2xl">
                {employee.full_name || `${employee.first_name} ${employee.last_name}`}
              </CardTitle>
              <CardDescription>{employee.job_category}</CardDescription>
              <div className="flex gap-2 mt-2">
                <Badge className={getStatusColor(employee.status)}>
                  {employee.status.charAt(0).toUpperCase() + employee.status.slice(1)}
                </Badge>
                <Badge variant="outline">
                  {getEmploymentTypeLabel(employee.employment_type)}
                </Badge>
              </div>
            </div>
          </div>
          {onClose && (
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              ✕
            </button>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Personal Information */}
        <div>
          <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
            <User className="h-5 w-5" />
            Personal Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-sm text-gray-500">Full Name</p>
              <p className="font-medium">
                {employee.first_name} {employee.middle_name ? `${employee.middle_name} ` : ''}{employee.last_name}
                {employee.name_extension && ` ${employee.name_extension}`}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-gray-500">Date of Birth</p>
              <p className="font-medium">{employee.date_of_birth}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-gray-500 flex items-center gap-1">
                <Mail className="h-3 w-3" /> Email
              </p>
              <p className="font-medium">{employee.email}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-gray-500 flex items-center gap-1">
                <Phone className="h-3 w-3" /> Phone
              </p>
              <p className="font-medium">{employee.phone_number}</p>
            </div>
            <div className="space-y-1 md:col-span-2">
              <p className="text-sm text-gray-500 flex items-center gap-1">
                <MapPin className="h-3 w-3" /> Address
              </p>
              <p className="font-medium">{employee.home_address}</p>
            </div>
          </div>
        </div>

        {/* Emergency Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Emergency Contact</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-sm text-gray-500">Contact Person</p>
              <p className="font-medium">{employee.emergency_contact_name}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-gray-500">Relationship</p>
              <p className="font-medium">{employee.relationship}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-gray-500">Contact Number</p>
              <p className="font-medium">{employee.emergency_contact_number}</p>
            </div>
          </div>
        </div>

        {/* Employment Details */}
        <div>
          <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
            <Briefcase className="h-5 w-5" />
            Employment Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-sm text-gray-500">Employee ID</p>
              <p className="font-medium">{employee.id}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-gray-500">Department</p>
              <p className="font-medium">{employee.department}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-gray-500">Position</p>
              <p className="font-medium">{employee.job_category}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-gray-500">Role</p>
              <p className="font-medium">{employee.role}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-gray-500 flex items-center gap-1">
                <Calendar className="h-3 w-3" /> Start Date
              </p>
              <p className="font-medium">{employee.start_date}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-gray-500 flex items-center gap-1">
                <DollarSign className="h-3 w-3" /> Basic Salary
              </p>
              <p className="font-medium">₱{Number(employee.basic_salary).toLocaleString()}</p>
            </div>
            {employee.reporting_manager && (
              <div className="space-y-1">
                <p className="text-sm text-gray-500">Reporting Manager</p>
                <p className="font-medium">{employee.reporting_manager}</p>
              </div>
            )}
            {employee.manager_id && (
              <div className="space-y-1">
                <p className="text-sm text-gray-500">Manager ID</p>
                <p className="font-medium">{employee.manager_id}</p>
              </div>
            )}
          </div>
        </div>

        {/* Government Numbers */}
        {(employee.tin || employee.sss_number || employee.pagibig_number || employee.philhealth_number) && (
          <div>
            <h3 className="text-lg font-semibold mb-3">Government Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {employee.tin && (
                <div className="space-y-1">
                  <p className="text-sm text-gray-500">TIN</p>
                  <p className="font-medium">{employee.tin}</p>
                </div>
              )}
              {employee.sss_number && (
                <div className="space-y-1">
                  <p className="text-sm text-gray-500">SSS Number</p>
                  <p className="font-medium">{employee.sss_number}</p>
                </div>
              )}
              {employee.pagibig_number && (
                <div className="space-y-1">
                  <p className="text-sm text-gray-500">Pag-IBIG Number</p>
                  <p className="font-medium">{employee.pagibig_number}</p>
                </div>
              )}
              {employee.philhealth_number && (
                <div className="space-y-1">
                  <p className="text-sm text-gray-500">PhilHealth Number</p>
                  <p className="font-medium">{employee.philhealth_number}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Bank Details */}
        {(employee.bank_name || employee.account_name || employee.account_number) && (
          <div>
            <h3 className="text-lg font-semibold mb-3">Bank Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {employee.bank_name && (
                <div className="space-y-1">
                  <p className="text-sm text-gray-500">Bank</p>
                  <p className="font-medium">{employee.bank_name}</p>
                </div>
              )}
              {employee.account_name && (
                <div className="space-y-1">
                  <p className="text-sm text-gray-500">Account Name</p>
                  <p className="font-medium">{employee.account_name}</p>
                </div>
              )}
              {employee.account_number && (
                <div className="space-y-1">
                  <p className="text-sm text-gray-500">Account Number</p>
                  <p className="font-medium">{employee.account_number}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Dates */}
        <div className="border-t pt-4">
          <div className="grid grid-cols-2 gap-4 text-sm text-gray-500">
            <p>Created: {new Date(employee.created_at).toLocaleDateString()}</p>
            <p>Last Updated: {new Date(employee.updated_at).toLocaleDateString()}</p>
            {employee.deleted_at && (
              <p className="text-red-500">Archived: {new Date(employee.deleted_at).toLocaleDateString()}</p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}