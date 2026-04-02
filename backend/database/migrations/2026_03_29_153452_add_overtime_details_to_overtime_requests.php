<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::table('overtime_requests', function (Blueprint $table) {
            $table->string('day_type')->default('regular')->after('date');
            $table->float('calculated_pay')->nullable()->after('day_type');
            $table->timestamp('approved_at')->nullable()->after('status');
            $table->timestamp('rejected_at')->nullable()->after('approved_at');
            $table->text('rejection_reason')->nullable()->after('rejected_at');
            $table->foreignId('approved_by_user_id')->nullable()->constrained('users');
            $table->foreignId('rejected_by_user_id')->nullable()->constrained('users');
        });
    }

    public function down(): void {
        Schema::table('overtime_requests', function (Blueprint $table) {
            $table->dropColumn([
                'day_type', 'calculated_pay', 'approved_at', 'rejected_at',
                'rejection_reason', 'approved_by_user_id', 'rejected_by_user_id'
            ]);
        });
    }
};