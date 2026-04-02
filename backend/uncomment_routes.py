import re

with open('routes/api.php', 'r') as f:
    content = f.read()

# Add missing imports for uncommented controllers
imports = """
use App\Http\Controllers\JobPostingController;
use App\Http\Controllers\SalaryRevisionController;
use App\Http\Controllers\ApplicantController;
use App\Http\Controllers\InterviewController;
use App\Http\Controllers\JobOfferController;
use App\Http\Controllers\LeaveBalanceController;
use App\Http\Controllers\LeaveRequestController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\HolidayController;
"""

if "use App\Http\Controllers\JobPostingController;" not in content:
    content = content.replace('use App\Http\Controllers\NewHireController;', 'use App\Http\Controllers\\NewHireController;\n' + imports)

# List of strings that start a commented route line we want to uncomment
# e.g., "// Route::get('/salary-revisions'," -> "Route::get('/salary-revisions',"
lines = content.split('\n')
new_lines = []
for line in lines:
    if line.strip().startswith('// Route::') and not 'overtime-requests' in line and not 'payroll-bonuses' in line and not 'deduction-categories' in line and not 'payslips/{payslip}/adjust' in line:
        new_lines.append(line.replace('// Route::', 'Route::', 1))
    else:
        new_lines.append(line)

with open('routes/api.php', 'w') as f:
    f.write('\n'.join(new_lines))

