# HR Harmony Suite - UI/UX Navigation Guides

## Table of Contents
- [Employees Management](#employees-management)
- [Recruitment](#recruitment)
- [Leave Management](#leave-management)
- [Payroll & Accounting](#payroll--accounting)
- [Attendance](#attendance)
- [Training Management](#training-management)
- [Performance Management](#performance-management)
- [Test Credentials](#test-credentials)

---

## Employees Management

The **Employees** system is used to manage employee records, departments, and user accounts.

### For Admin
**What you can do:**
- View all employees and create new employees
- Manage employee details (name, contact, salary, etc.)
- Assign roles and departments
- Create user accounts and reset passwords
- View onboarding status

**Navigation:**
1. Click **Employees** in the sidebar
2. Use **Search** to find employees by name or ID
3. Click employee name to view/edit details
4. **Cannot manually create new employees** - use New Hires workflow instead (enforced workflow)
5. To view onboarding: Check **New Hires** tab (if applicable to see new employees in onboarding)

**Key Fields:**
- Status: `active`, `inactive`, `on_leave`, `suspended`
- Department: HR, Finance, Front Office, Food & Beverage, Housekeeping
- Shift: Morning (6 AM - 2 PM), Afternoon (2 PM - 10 PM), Night (10 PM - 6 AM)

---

### For HR
**What you can do:**
- View all employees
- Create employees through the **New Hires** workflow
- Manage onboarding checklist
- Reassign departments
- View training assignments
- Process leave requests

**Navigation:**
1. **Create Employee Via:**
   - **New Hires** tab → Create new hire record → Add to onboarding
   - OR **Recruitment** → Job Offers → Convert offer to new hire
2. **Day-to-day tasks:**
   - Check **New Hires** for pending onboarding items
   - Process **Leave Requests** (Pending tab)
   - Monitor **Training** assignments
   - Track **Attendance** anomalies

**Pro Tips:**
- Use filters to sort by department, shift, or status
- Check **Recruitment** → **Job Offers** to convert hiring to active employees
- Monitor **Training Completed** to ensure compliance

---

### For Employee
**What you can do:**
- View your own profile
- See basic details (name, ID, position)
- Cannot modify personal info (contact HR)

**Navigation:**
1. **My Profile:** Click profile icon → View your employee record
2. **Personal Info:** Read-only view of your employment details

---

## Recruitment

The **Recruitment** system manages the entire hiring pipeline from job posting to offer acceptance.

### For HR
**What you can do:**
- Create and manage job postings
- View and screen applicants
- Schedule interviews
- Send job offers
- Convert accepted offers to new hires

**Navigation:**
1. **Create Job Posting:**
   - Click **+ New Job Posting**
   - Fill: Title, Department, Description, Salary Range, Required Experience, Slots
   - Set **Status** to "open"
   - Set **Closes At** date

2. **Manage Applicants:**
   - View **Applicants by Position**
   - Filter by **Status**: applied, screening, interview, offer, hired, rejected
   - Click applicant to view resume/cover letter
   - Update status as pipeline progresses

3. **Schedule Interview:**
   - Click applicant → **Schedule Interview**
   - Select **Interview Type**: phone, video, onsite, technical
   - Choose **Interviewer** (usually Manager or HR)
   - Set date/time and location
   - Interview status will auto-update based on outcome

4. **Send Job Offer:**
   - Click applicant → **Create Offer**
   - Set **Offered Salary**, **Start Date**, **Expiration Date**
   - Applicant receives notification
   - Track offer **Status**: pending, accepted, declined, expired

5. **Hire Candidate:**
   - Once offer accepted → Click **Convert to New Hire**
   - Creates onboarding record in **New Hires**
   - New hire appears in onboarding workflow

**Status Flow:**
`Applied` → `Screening` → `Interview` → `Offer` → `Hired` (or rejected at any step)

---

### For Manager
**What you can do:**
- View job postings in your department
- Interview assigned candidates
- Provide feedback on interviews
- Approve or reject candidates for your team

**Navigation:**
1. **View Jobs:** Recruitment → **Job Postings** (filtered to your department)
2. **Conduct Interview:**
   - Look for assigned interviews in your calendar
   - Click **Interview** → Record results (passed/failed/no-show)
   - Add feedback notes
3. **Hiring Decision:** HR will contact you for approval before sending offer

---

### For Admin
**What you can do:**
- Full access to all recruitment data
- Create/edit/delete job postings
- Override offer decisions
- Bulk reject applicants
- Manage recruitment templates

---

## Leave Management

The **Leave** system manages employee leave requests, balances, and approvals.

### For Employee
**What you can do:**
- View leave balance for each leave type
- File leave request
- Check request status (pending/approved/rejected)
- View leave history

**Navigation:**
1. **Check Balance:**
   - Go to **Leave** → **My Balances**
   - See available days for: vacation, sick, emergency, maternity, paternity

2. **File Leave Request:**
   - Click **File New Request**
   - Fill: Leave Type, From Date, To Date, Reason
   - Add contact person & phone for emergencies
   - Submit
   - Status changes: `pending` → `approved`/`rejected`

3. **View Requests:**
   - See all your requests with status
   - Cannot cancel approved requests (contact HR)

---

### For Manager
**What you can do:**
- View team leave requests
- Approve or reject team member requests
- See team availability
- Monitor leave taken vs balance

**Navigation:**
1. **Manage Team Requests:**
   - Go to **Leave** → **Manage Requests**
   - Filter by **Status**: Pending, Approved, Rejected
   - Review request details
   - Click **Approve** or **Reject**
   - Add notes (optional)

2. **Team Calendar:**
   - See when team members are on leave
   - Plan coverage accordingly

**Approval Tips:**
- Check team workload before approving
- Ensure coverage exists
- Consider leave type (vacation needs more notice than sick)

---

### For HR
**What you can do:**
- View all employee leave requests
- Override approve/reject
- Manage leave types and policies
- Generate leave reports
- Audit leave usage

**Navigation:**
1. **Monitor Leave:**
   - **Leave** → See all pending requests
   - Filter by department or employee
   - Check against leave balance

2. **Leave Balances:**
   - Employee has balance shown automatically
   - System blocks requests exceeding balance

3. **Leave Types:**
   - `Vacation`: 15 days/year
   - `Sick`: 10 days/year
   - `Emergency`: 5 days/year
   - `Maternity/Paternity`: Special (policy-dependent)
   - `Unpaid`: Unlimited (with approval)

---

### For Admin
**What you can do:**
- Configure leave policies
- Adjust leave balances
- Reset annual leave
- Bulk import leave requests
- Override any leave decision

---

## Payroll & Accounting

The **Payroll** and **Accounting** systems manage employee compensation, deductions, and financial reporting.

### For Accountant
**What you can do:**
- View payroll periods
- Generate and review payslips
- Process payments
- Manage deductions and allowances
- Run financial reports
- Track payroll audit logs

**Navigation:**
1. **View Payroll Period:**
   - Go to **Payroll** → **Payroll Periods**
   - See calendar with periods (March 1-31, 2026 is current)
   - Status: `open`, `processing`, `computed`, `approved`, `paid`

2. **Generate Payslips:**
   - Click period → **Generate Payslips**
   - System auto-calculates:
     - Basic pay (pro-rated if partial month)
     - Gross pay = basic + allowances + overtime
     - Deductions: SSS (4.5%), PhilHealth (2.75%), Pag-IBIG (1%), Tax (variable)
     - Net pay = gross - deductions

3. **Review Individual Payslip:**
   - **Payroll** → **Payslips** tab
   - Click employee name
   - Verify all fields
   - Approve if correct
   - Reject with notes if errors

4. **Track Deductions:**
   - Employee can have: SSS Loan, Pag-IBIG Loan, Company Loan, Uniform Deduction
   - View in **Deduction Management**
   - Manual deductions added here appear on payslip

5. **Generate Reports:**
   - **Accounting** → **Payroll Report**
   - **Deductions Report**
   - **Tax Withholding Summary**
   - Export for audit

---

### For HR
**What you can do:**
- View payslips (read-only)
- Verify employee's payroll data is correct
- Manage salary changes (Salary Revisions)
- Upload time/attendance data

**Navigation:**
1. **Salary Revisions:**
   - Go to **Salary Revisions**
   - Click **+ New Revision**
   - Select employee, old salary, new salary
   - Choose reason: promotion, merit, annual_review, market_adjustment, correction, other
   - Set effective date
   - Accountant approves
   - Takes effect on next payroll

2. **Verify Payroll:**
   - Check **Payslips** match employee records
   - Confirm deductions are correct
   - Alert Accountant to any discrepancies

---

### For Manager
**What you can do:**
- View team payslips (aggregated, not individual)
- See payroll summary
- Verify no payroll errors for team

**Navigation:**
1. **Team Payroll:**
   - Managers cannot see individual payslips for privacy
   - Can see bulk reports only

---

### For Employee
**What you can do:**
- View your own payslip
- Check deductions
- Download payslip (PDF)
- Request payslip reprint

**Navigation:**
1. **My Payslip:**
   - Go to **Payroll** → **My Payslip**
   - See latest salary, deductions, net pay
   - View deduction breakdown
   - Download for records

**Key Payslip Fields:**
- **Earnings**: Basic Pay + Overtime + Allowances (transport, meals)
- **Deductions**: SSS, PhilHealth, Pag-IBIG, Tax Withholding, Loans
- **Net Pay**: Take-home amount

---

## Attendance

The **Attendance** system tracks daily login/logout and marks presence/absences.

### For Employee
**What you can do:**
- Clock in/out (automatic or manual entry for past dates)
- View attendance histor
- Request attendance correction if error

**Navigation:**
1. **Clock In/Out:** (Manual entry if system doesn't auto-track)
   - Go to **Attendance** → **My Record**
   - Time In / Time Out
   - System records hours worked

2. **View History:**
   - See monthly attendance calendar
   - Green: Present, Red: Absent, Yellow: Late, Blue: On Leave
   - Hover for hours worked, overtime

---

### For Manager
**What you can do:**
- View team attendance
- Mark present/absent for team members
- Approve overtime requests from attendance
- Identify attendance issues
- Generate team attendance report

**Navigation:**
1. **Team Attendance:**
   - Go to **Attendance**
   - Filter by team/department
   - Calendar view of everyone's status

2. **Mark Attendance:**
   - Click date/employee
   - Mark: Present, Absent, Late, On Leave
   - Record late arrival time (in minutes)
   - Add remarks

3. **Overtime Requests:**
   - Attendance data triggers overtime auto-requests
   - Go to **Overtime** → **Pending Requests**
   - Review employee's extra hours
   - Approve or reject
   - Approved overtime → Added to next payslip

4. **Reports:**
   - Generate **Team Attendance Report**
   - Identify chronic absenteeism
   - Track overtime trends

**Attendance Rules:**
- 8-hour workday (varies by shift)
- Late = arrival after scheduled time
- 1st hour late = 1 hour deduction
- 2+ hours late = full day absent deduction
- On unpaid leave = not marked absent

---

### For HR
**What you can do:**
- View all company attendance
- Approve/reject overtime
- Manage shift schedules
- Investigate attendance disputes
- Run compliance reports

**Navigation:**
1. **Company Attendance:**  
   - **Attendance** → See all employees
   - Filter by department, shift, or date range

2. **Overtime Approval:**
   - **Overtime** → **Pending**
   - Review manager-approved requests
   - Final approval
   - Amount calculated based on hourly rate

3. **Shift Management:**
   - Manage shifts (Morning, Afternoon, Night)
   - Assign employees to shifts
   - View shift utilization

---

### For Admin
**What you can do:**
- Bulk import attendance from system
- Override any attendance record
- Create attendance reports for audit
- Manage shift configurations

---

## Training Management

The **Training** system manages employee skill development, certifications, and mandatory trainings.

### For Employee
**What you can do:**
- View assigned training courses
- Track training progress
- Enroll in optional courses
- View certification expiry dates

**Navigation:**
1. **My Trainings:**
   - Go to **Training** → **My Courses**
   - See status: assigned, in_progress, completed, expired
   - Mandatory courses marked with ⚠️
   - Optional courses available for enrollment

2. **Course Details:**
   - Course name, description, duration
   - Assigned date, due date, completion date
   - Score (if completed)

3. **Expired Training:**
   - System alerts if certification expired
   - Manager will request renewal

---

### For Manager
**What you can do:**
- View team training assignments
- Assign new courses to team
- Track completion status
- Identify compliance gaps
- Request training renewals

**Navigation:**
1. **Team Training:**
   - Go to **Training** → **Team Courses**
   - Filter by status
   - See completion percentage

2. **Assign Training:**
   - Click **+ Assign Course**
   - Select employee(s)
   - Choose course from catalog
   - Set due date
   - Send notification to employee

3. **Track Completion:**
   - See who's completed mandatory trainings
   - Flag expired certifications
   - Request renewal

**Mandatory Trainings:**
- Hotel Operations Orientation (8 hours) - All employees
- Fire Safety & Emergency (4 hours) - Annual
- Food Safety HACCP (8 hours) - Kitchen/F&B staff - Valid 24 months
- Sexual Harassment Prevention (2 hours) - Annual

---

### For HR
**What you can do:**
- Create training courses
- Manage course catalog
- Bulk assign trainings
- Track compliance
- Generate training reports
- Manage training budget

**Navigation:**
1. **Course Catalog:**
   - **Training** → **Courses**
   - View all available courses
   - Edit course details (duration, validity, mandatory flag)

2. **Bulk Assign:**
   - Click **+ Bulk Assign**
   - Select trainee group (dept, role)
   - Choose course
   - Set deadline
   - System sends notifications

3. **Compliance Tracking:**
   - View **Training Compliance Report**
   - Identify who hasn't completed mandatory training
   - Export list for follow-up

4. **Course Management:**
   - Create new course for specific roles
   - Set validity period (some trainings expire)
   - Mark as mandatory or optional

---

### For Admin
**What you can do:**
- Full control over training system
- Create custom training programs
- Manage training providers
- Budget allocation
- Compliance certification

---

## Performance Management

The **Performance** system tracks employee goals, evaluations, and KPIs for career development.

### For Employee
**What you can do:**
- View personal goals and progress
- Self-evaluate performance
- Track KPI achievements
- Request feedback from manager

**Navigation:**
1. **My Goals:**
   - Go to **Performance** → **My Goals**
   - See Q1, Q2, Q3, Q4 targets
   - View progress percentage
   - Status: not_started, in_progress, completed, overdue, cancelled

2. **My Evaluation:**
   - If manager assigned evaluation form
   - Complete self-rating section
   - View manager feedback (after submission)

---

### For Manager
**What you can do:**
- Set team member goals
- Conduct performance evaluations
- Track KPI progress
- Provide regular feedback
- Plan performance development

**Navigation:**
1. **Set Goals:**
   - Go to **Performance** → **Team Goals**
   - Click **+ Set Goal**
   - Employee name, goal title, description
   - Due date, priority (low/medium/high/critical)
   - Save
   - Employee receives notification

2. **Track Progress:**
   - View team member goal progress
   - Provide feedback periodically
   - Update progress %
   - Mark complete when achieved

3. **Conduct Evaluation:**
   - At quarter-end or performance review period
   - Click **+ Start Evaluation**
   - Select evaluation form template
   - Rate competencies (1-5 scale)
   - Add comments
   - Employee completes self-evaluation
   - Schedule feedback meeting

4. **KPI Monitoring:**
   - View assigned KPIs
   - Track current vs target value
   - KPI status: active, achieved, not_achieved, cancelled

**Performance Periods:**
- Q1: Jan-Mar
- Q2: Apr-Jun
- Q3: Jul-Sep
- Q4: Oct-Dec
- Annual review: Dec-Jan

---

### For HR
**What you can do:**
- Design evaluation forms
- Manage performance calendar
- Audit evaluations
- Generate performance reports
- Manage succession planning

**Navigation:**
1. **Evaluation Forms:**
   - **Performance** → **Forms**
   - Create custom evaluation forms
   - Define competencies and rating scales
   - Set forms per role/department

2. **Performance Calendar:**
   - Schedule evaluation periods
   - Notify managers of deadlines
   - Track submission status

3. **Reports:**
   - Generate **Performance Summary Report**
   - Identify high performers and at-risk employees
   - Succession planning data

---

---

## Test Credentials

Use these credentials to test each role's perspective:

| Role       | Email                    | Password   |
|------------|--------------------------|------------|
| Admin      | admin@hrharmony.com      | Admin@1234 |
| HR         | hr@hrharmony.com         | Hr@12345   |
| Manager    | manager@hrharmony.com    | Manager@1  |
| Accountant | accountant@hrharmony.com | Account@1  |
| Employee   | employee@hrharmony.com   | Employee@1 |

**Sample Employee Accounts:**
- Maria Santos (Admin): maria.santos@bluelotus.com / Admin@1234
- Ana Reyes (HR): ana.reyes@bluelotus.com / Hr@123456
- Roberto dela Cruz (Accountant): roberto.delacruz@bluelotus.com / Account@1
- Jerome Villanueva (Manager): jerome.villanueva@bluelotus.com / Manager@1

---

## Quick Navigation Tips

**For All Users:**
- Use the **sidebar** to navigate between modules
- Use **search** to find employees, leave requests, etc.
- Click your **profile icon** to logout or view settings
- All dates use format: YYYY-MM-DD
- All times in 24-hour format

**Keyboard Shortcuts (Coming Soon):**
- `Ctrl+K` - Search
- `Ctrl+/` - Help

**Common Tasks:**
- **Add Employee:** HR → New Hires → Create New Hire → Onboarding Checklist
- **File Leave:** Employee → Leave → File New Request
- **Process Payroll:** Accountant → Payroll → Review Payslips → Approve
- **Assign Training:** Manager → Training → Assign Course
- **View Attendance:** Manager → Attendance → Team View
- **Hire Someone:** HR → Recruitment → Applicants → Interview → Offer → Hire

---

**Last Updated:** March 28, 2026
**HR Harmony Suite v1.0**
