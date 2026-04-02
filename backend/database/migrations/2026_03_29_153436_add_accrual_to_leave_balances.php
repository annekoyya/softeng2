<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::table('leave_balances', function (Blueprint $table) {
            $table->float('accrual_month')->default(0)->after('remaining_days');
            $table->float('carryover_previous')->default(0)->after('accrual_month');
        });

        // Create adjustments table
        Schema::create('leave_balance_adjustments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('leave_balance_id')->constrained();
            $table->float('adjustment_days');
            $table->text('reason');
            $table->foreignId('adjusted_by')->constrained('users');
            $table->timestamps();
        });
    }

    public function down(): void {
        Schema::table('leave_balances', function (Blueprint $table) {
            $table->dropColumn(['accrual_month', 'carryover_previous']);
        });
        Schema::dropIfExists('leave_balance_adjustments');
    }
};