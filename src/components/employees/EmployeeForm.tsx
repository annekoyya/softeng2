import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Employee, EmployeeFormData } from '@/types/employee';

const employeeSchema = z.object({
  first_name: z.string().min(1, 'First name is required'),
  last_name: z.string().min(1, 'Last name is required'),
  middle_name: z.string().optional(),
  name_extension: z.string().optional(),
  date_of_birth: z.string().min(1, 'Date of birth is required'),
  email: z.string().email('Invalid email address'),
  phone_number: z.string().min(1, 'Phone number is required'),
  home_address: z.string().min(1, 'Address is required'),
  emergency_contact_name: z.string().min(1, 'Emergency contact name is required'),
  emergency_contact_number: z.string().min(1, 'Emergency contact number is required'),
  relationship: z.string().min(1, 'Relationship is required'),
  tin: z.string().optional(),
  sss_number: z.string().optional(),
  pagibig_number: z.string().optional(),
  philhealth_number: z.string().optional(),
  bank_name: z.string().optional(),
  account_name: z.string().optional(),
  account_number: z.string().optional(),
  start_date: z.string().min(1, 'Start date is required'),
  end_date: z.string().optional(),
  department: z.string().min(1, 'Department is required'),
  job_category: z.string().min(1, 'Job category is required'),
  employment_type: z.enum(['regular', 'probationary', 'contractual', 'part_time', 'intern']),
  reporting_manager: z.string().optional(),
  basic_salary: z.number().min(0, 'Salary must be positive'),
  role: z.enum(['Employee', 'HR', 'Manager', 'Accountant', 'Admin']).optional(),
  manager_id: z.number().optional(),
});

interface EmployeeFormProps {
  employee?: Employee;
  onSubmit: (data: EmployeeFormData) => Promise<void>;
  onCancel?: () => void;
  isLoading?: boolean;
}

export function EmployeeForm({ employee, onSubmit, onCancel, isLoading }: EmployeeFormProps) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<EmployeeFormData>({
    resolver: zodResolver(employeeSchema),
    defaultValues: employee ? {
      first_name: employee.first_name,
      last_name: employee.last_name,
      middle_name: employee.middle_name || undefined,
      name_extension: employee.name_extension || undefined,
      date_of_birth: employee.date_of_birth,
      email: employee.email,
      phone_number: employee.phone_number,
      home_address: employee.home_address,
      emergency_contact_name: employee.emergency_contact_name,
      emergency_contact_number: employee.emergency_contact_number,
      relationship: employee.relationship,
      tin: employee.tin || undefined,
      sss_number: employee.sss_number || undefined,
      pagibig_number: employee.pagibig_number || undefined,
      philhealth_number: employee.philhealth_number || undefined,
      bank_name: employee.bank_name || undefined,
      account_name: employee.account_name || undefined,
      account_number: employee.account_number || undefined,
      start_date: employee.start_date,
      end_date: employee.end_date || undefined,
      department: employee.department,
      job_category: employee.job_category,
      employment_type: employee.employment_type,
      reporting_manager: employee.reporting_manager || undefined,
      basic_salary: parseFloat(employee.basic_salary),
      role: employee.role,
      manager_id: employee.manager_id || undefined,
    } : {
      employment_type: 'regular',
      role: 'Employee',
    },
  });

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>{employee ? 'Edit Employee' : 'Add New Employee'}</CardTitle>
        <CardDescription>
          {employee ? 'Update employee information' : 'Enter employee details to create a new record'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Personal Information */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Controller
                name="first_name"
                control={control}
                render={({ field }) => (
                  <div>
                    <label className="text-sm font-medium">First Name *</label>
                    <Input {...field} placeholder="First name" />
                    {errors.first_name && <p className="text-sm text-red-500">{errors.first_name.message}</p>}
                  </div>
                )}
              />
              <Controller
                name="last_name"
                control={control}
                render={({ field }) => (
                  <div>
                    <label className="text-sm font-medium">Last Name *</label>
                    <Input {...field} placeholder="Last name" />
                    {errors.last_name && <p className="text-sm text-red-500">{errors.last_name.message}</p>}
                  </div>
                )}
              />
              <Controller
                name="middle_name"
                control={control}
                render={({ field }) => (
                  <div>
                    <label className="text-sm font-medium">Middle Name</label>
                    <Input {...field} placeholder="Middle name" />
                  </div>
                )}
              />
              <Controller
                name="name_extension"
                control={control}
                render={({ field }) => (
                  <div>
                    <label className="text-sm font-medium">Name Extension</label>
                    <Input {...field} placeholder="Jr., Sr., III, etc." />
                  </div>
                )}
              />
              <Controller
                name="date_of_birth"
                control={control}
                render={({ field }) => (
                  <div>
                    <label className="text-sm font-medium">Date of Birth *</label>
                    <Input type="date" {...field} />
                    {errors.date_of_birth && <p className="text-sm text-red-500">{errors.date_of_birth.message}</p>}
                  </div>
                )}
              />
              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <div>
                    <label className="text-sm font-medium">Email *</label>
                    <Input type="email" {...field} placeholder="email@example.com" />
                    {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
                  </div>
                )}
              />
              <Controller
                name="phone_number"
                control={control}
                render={({ field }) => (
                  <div>
                    <label className="text-sm font-medium">Phone Number *</label>
                    <Input {...field} placeholder="+63 912 345 6789" />
                    {errors.phone_number && <p className="text-sm text-red-500">{errors.phone_number.message}</p>}
                  </div>
                )}
              />
              <Controller
                name="home_address"
                control={control}
                render={({ field }) => (
                  <div className="md:col-span-2">
                    <label className="text-sm font-medium">Address *</label>
                    <Input {...field} placeholder="Complete address" />
                    {errors.home_address && <p className="text-sm text-red-500">{errors.home_address.message}</p>}
                  </div>
                )}
              />
            </div>
          </div>

          {/* Emergency Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Emergency Contact</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Controller
                name="emergency_contact_name"
                control={control}
                render={({ field }) => (
                  <div>
                    <label className="text-sm font-medium">Contact Person *</label>
                    <Input {...field} placeholder="Full name" />
                    {errors.emergency_contact_name && <p className="text-sm text-red-500">{errors.emergency_contact_name.message}</p>}
                  </div>
                )}
              />
              <Controller
                name="relationship"
                control={control}
                render={({ field }) => (
                  <div>
                    <label className="text-sm font-medium">Relationship *</label>
                    <Input {...field} placeholder="Spouse, Parent, etc." />
                    {errors.relationship && <p className="text-sm text-red-500">{errors.relationship.message}</p>}
                  </div>
                )}
              />
              <Controller
                name="emergency_contact_number"
                control={control}
                render={({ field }) => (
                  <div>
                    <label className="text-sm font-medium">Contact Number *</label>
                    <Input {...field} placeholder="Emergency phone number" />
                    {errors.emergency_contact_number && <p className="text-sm text-red-500">{errors.emergency_contact_number.message}</p>}
                  </div>
                )}
              />
            </div>
          </div>

          {/* Government Numbers */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Government Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Controller
                name="tin"
                control={control}
                render={({ field }) => (
                  <div>
                    <label className="text-sm font-medium">TIN</label>
                    <Input {...field} placeholder="Tax Identification Number" />
                  </div>
                )}
              />
              <Controller
                name="sss_number"
                control={control}
                render={({ field }) => (
                  <div>
                    <label className="text-sm font-medium">SSS Number</label>
                    <Input {...field} placeholder="SSS number" />
                  </div>
                )}
              />
              <Controller
                name="pagibig_number"
                control={control}
                render={({ field }) => (
                  <div>
                    <label className="text-sm font-medium">Pag-IBIG Number</label>
                    <Input {...field} placeholder="Pag-IBIG number" />
                  </div>
                )}
              />
              <Controller
                name="philhealth_number"
                control={control}
                render={({ field }) => (
                  <div>
                    <label className="text-sm font-medium">PhilHealth Number</label>
                    <Input {...field} placeholder="PhilHealth number" />
                  </div>
                )}
              />
            </div>
          </div>

          {/* Employment Details */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Employment Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Controller
                name="start_date"
                control={control}
                render={({ field }) => (
                  <div>
                    <label className="text-sm font-medium">Start Date *</label>
                    <Input type="date" {...field} />
                    {errors.start_date && <p className="text-sm text-red-500">{errors.start_date.message}</p>}
                  </div>
                )}
              />
              <Controller
                name="end_date"
                control={control}
                render={({ field }) => (
                  <div>
                    <label className="text-sm font-medium">End Date</label>
                    <Input type="date" {...field} />
                  </div>
                )}
              />
              <Controller
                name="department"
                control={control}
                render={({ field }) => (
                  <div>
                    <label className="text-sm font-medium">Department *</label>
                    <Input {...field} placeholder="IT, HR, Finance, etc." />
                    {errors.department && <p className="text-sm text-red-500">{errors.department.message}</p>}
                  </div>
                )}
              />
              <Controller
                name="job_category"
                control={control}
                render={({ field }) => (
                  <div>
                    <label className="text-sm font-medium">Job Category *</label>
                    <Input {...field} placeholder="Software Engineer, HR Manager, etc." />
                    {errors.job_category && <p className="text-sm text-red-500">{errors.job_category.message}</p>}
                  </div>
                )}
              />
              <Controller
                name="employment_type"
                control={control}
                render={({ field }) => (
                  <div>
                    <label className="text-sm font-medium">Employment Type *</label>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select employment type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="regular">Regular</SelectItem>
                        <SelectItem value="probationary">Probationary</SelectItem>
                        <SelectItem value="contractual">Contractual</SelectItem>
                        <SelectItem value="part_time">Part-time</SelectItem>
                        <SelectItem value="intern">Intern</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.employment_type && <p className="text-sm text-red-500">{errors.employment_type.message}</p>}
                  </div>
                )}
              />
              <Controller
                name="basic_salary"
                control={control}
                render={({ field }) => (
                  <div>
                    <label className="text-sm font-medium">Basic Salary *</label>
                    <Input
                      type="number"
                      {...field}
                      onChange={(e) => field.onChange(parseFloat(e.target.value))}
                      placeholder="0.00"
                    />
                    {errors.basic_salary && <p className="text-sm text-red-500">{errors.basic_salary.message}</p>}
                  </div>
                )}
              />
              <Controller
                name="reporting_manager"
                control={control}
                render={({ field }) => (
                  <div>
                    <label className="text-sm font-medium">Reporting Manager</label>
                    <Input {...field} placeholder="Manager name" />
                  </div>
                )}
              />
              <Controller
                name="role"
                control={control}
                render={({ field }) => (
                  <div>
                    <label className="text-sm font-medium">System Role</label>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Employee">Employee</SelectItem>
                        <SelectItem value="HR">HR</SelectItem>
                        <SelectItem value="Manager">Manager</SelectItem>
                        <SelectItem value="Accountant">Accountant</SelectItem>
                        <SelectItem value="Admin">Admin</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}
              />
              <Controller
                name="manager_id"
                control={control}
                render={({ field }) => (
                  <div>
                    <label className="text-sm font-medium">Manager ID</label>
                    <Input
                      type="number"
                      {...field}
                      onChange={(e) => field.onChange(parseInt(e.target.value))}
                      placeholder="Manager employee ID"
                    />
                  </div>
                )}
              />
            </div>
          </div>

          {/* Bank Details */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Bank Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Controller
                name="bank_name"
                control={control}
                render={({ field }) => (
                  <div>
                    <label className="text-sm font-medium">Bank Name</label>
                    <Input {...field} placeholder="Bank name" />
                  </div>
                )}
              />
              <Controller
                name="account_name"
                control={control}
                render={({ field }) => (
                  <div>
                    <label className="text-sm font-medium">Account Name</label>
                    <Input {...field} placeholder="Account holder name" />
                  </div>
                )}
              />
              <Controller
                name="account_number"
                control={control}
                render={({ field }) => (
                  <div>
                    <label className="text-sm font-medium">Account Number</label>
                    <Input {...field} placeholder="Bank account number" />
                  </div>
                )}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-4 pt-4">
            {onCancel && (
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancel
              </Button>
            )}
            <Button type="submit" disabled={isLoading}>
              {isLoading ? 'Saving...' : employee ? 'Update Employee' : 'Create Employee'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}