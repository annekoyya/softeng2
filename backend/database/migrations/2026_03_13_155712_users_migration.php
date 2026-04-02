// database/migrations/2014_10_12_000000_create_users_table.php

<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email')->unique();
            $table->timestamp('email_verified_at')->nullable();
            $table->string('password');
            $table->enum('role', ['Admin', 'Manager', 'HR', 'Accounting', 'Employee'])->default('Employee');
            $table->rememberToken();
            $table->timestamps();
        });

        Schema::create('employees', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained();
            $table->string('first_name');
            $table->string('last_name');
            $table->string('middle_name')->nullable();
            $table->string('name_extension')->nullable();
            $table->date('date_of_birth')->nullable();
            $table->text('home_address')->nullable();
            $table->string('emergency_contact_name')->nullable();
            $table->string('email')->unique();
            $table->string('emergency_contact_number')->nullable();
            $table->string('phone_number');
            $table->string('relationship')->nullable();
            $table->string('tin')->nullable();
            $table->string('sss_number')->nullable();
            $table->string('pagibig_number')->nullable();
            $table->string('bank_name')->nullable();
            $table->string('account_name')->nullable();
            $table->string('account_number')->nullable();
            $table->date('start_date')->nullable();
            $table->string('department');
            $table->string('job_category');
            $table->string('employment_type')->default('Full-time');
            $table->foreignId('reporting_manager_id')->nullable()->constrained('employees');
            $table->enum('shift_sched', ['morning', 'afternoon', 'night'])->default('morning');
            $table->decimal('salary', 12, 2);
            $table->enum('status', ['active', 'archived', 'terminated'])->default('active');
            $table->timestamps();
            
            $table->index('department');
            $table->index('status');
            $table->index('email');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('employees');
        Schema::dropIfExists('users');
    }
};