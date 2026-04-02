<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        // Create holidays table if not exists
        if (!Schema::hasTable('holidays')) {
            Schema::create('holidays', function (Blueprint $table) {
                $table->id();
                $table->string('name');
                $table->date('date');
                $table->enum('type', ['regular', 'special'])->default('regular');
                $table->boolean('is_working_day')->default(false);
                $table->text('description')->nullable();
                $table->timestamps();
                
                $table->unique('date');
            });
        }

        // Add holiday_pay to payslips
        Schema::table('payslips', function (Blueprint $table) {
            if (!Schema::hasColumn('payslips', 'holiday_pay')) {
                $table->float('holiday_pay')->default(0)->after('overtime_pay');
            }
        });

        // Add holiday status to attendance
        Schema::table('attendance', function (Blueprint $table) {
            if (!Schema::hasColumn('attendance', 'is_holiday')) {
                $table->boolean('is_holiday')->default(false)->after('status');
            }
        });
    }

    public function down(): void
    {
        Schema::table('payslips', function (Blueprint $table) {
            $table->dropColumn('holiday_pay');
        });

        Schema::table('attendance', function (Blueprint $table) {
            $table->dropColumn('is_holiday');
        });

        Schema::dropIfExists('holidays');
    }
};