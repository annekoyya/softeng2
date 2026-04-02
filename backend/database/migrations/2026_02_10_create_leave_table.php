// database/migrations/2026_03_29_000002_create_leaves_table.php

<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('leave_requests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('employee_id')->constrained();
            $table->enum('leave_type', ['vacation', 'sick', 'emergency', 'unpaid', 'other']);
            $table->date('start_date');
            $table->date('end_date');
            $table->integer('num_days');
            $table->text('reason')->nullable();
            $table->enum('status', ['pending', 'approved', 'rejected'])->default('pending');
            $table->foreignId('approved_by_user_id')->nullable()->constrained('users');
            $table->timestamp('approved_date')->nullable();
            $table->timestamp('rejected_date')->nullable();
            $table->text('rejection_reason')->nullable();
            $table->timestamps();
            
            $table->index(['employee_id', 'status']);
            $table->index('leave_type');
        });

        Schema::create('leave_balances', function (Blueprint $table) {
            $table->id();
            $table->foreignId('employee_id')->constrained();
            $table->year('year');
            $table->integer('vacation_balance')->default(10);
            $table->integer('vacation_used')->default(0);
            $table->integer('sick_balance')->default(10);
            $table->integer('sick_used')->default(0);
            $table->integer('emergency_balance')->default(2);
            $table->integer('emergency_used')->default(0);
            $table->timestamp('last_updated')->nullable();
            $table->timestamps();
            
            $table->unique(['employee_id', 'year']);
            $table->index(['employee_id', 'year']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('leave_requests');
        Schema::dropIfExists('leave_balances');
    }
};