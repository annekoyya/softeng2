// database/migrations/2026_03_29_000003_create_overtime_requests_table.php

<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('overtime_requests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('employee_id')->constrained();
            $table->date('date');
            $table->decimal('hours', 5, 2);
            $table->enum('day_type', ['regular', 'rest_day', 'special_holiday', 'regular_holiday'])->default('regular');
            $table->text('reason')->nullable();
            $table->enum('status', ['pending', 'approved', 'rejected'])->default('pending');
            $table->foreignId('approved_by_user_id')->nullable()->constrained('users');
            $table->timestamp('approved_date')->nullable();
            $table->decimal('calculated_pay', 12, 2)->nullable();
            $table->timestamps();
            
            $table->index(['employee_id', 'date']);
            $table->index(['status', 'date']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('overtime_requests');
    }
};