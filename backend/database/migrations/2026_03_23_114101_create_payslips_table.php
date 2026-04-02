// database/migrations/2026_03_29_000001_create_payslips_table.php

<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('payroll_periods', function (Blueprint $table) {
            $table->id();
            $table->string('period_name'); // e.g., "March 1-15"
            $table->date('start_date');
            $table->date('end_date');
            $table->enum('status', ['open', 'closed', 'approved', 'paid'])->default('open');
            $table->timestamps();
        });

        Schema::create('payslips', function (Blueprint $table) {
            $table->id();
            $table->foreignId('employee_id')->constrained();
            $table->foreignId('payroll_period_id')->constrained();
            
            // Pay amounts
            $table->decimal('basic_pay', 12, 2)->default(0);
            $table->decimal('overtime_pay', 12, 2)->default(0);
            $table->decimal('holiday_pay', 12, 2)->default(0);
            $table->decimal('gross_pay', 12, 2)->default(0);
            
            // Deductions
            $table->decimal('sss_deduction', 12, 2)->default(0);
            $table->decimal('philhealth_deduction', 12, 2)->default(0);
            $table->decimal('pagibig_deduction', 12, 2)->default(0);
            $table->decimal('tax_deduction', 12, 2)->default(0);
            $table->decimal('other_deductions', 12, 2)->default(0);
            $table->decimal('total_deductions', 12, 2)->default(0);
            
            // Net pay
            $table->decimal('net_pay', 12, 2)->default(0);
            
            // Status
            $table->enum('status', ['draft', 'approved', 'paid'])->default('draft');
            
            // Approval
            $table->foreignId('approved_by_user_id')->nullable()->constrained('users');
            $table->timestamp('approved_date')->nullable();
            $table->timestamp('paid_date')->nullable();
            
            $table->timestamps();
            
            // Indexes
            $table->index(['employee_id', 'payroll_period_id']);
            $table->index('status');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('payslips');
        Schema::dropIfExists('payroll_periods');
    }
};