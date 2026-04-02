// database/migrations/2026_03_29_000006_create_evaluations_table.php

<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('evaluation_forms', function (Blueprint $table) {
            $table->id();
            $table->string('form_name');
            $table->json('questions');
            $table->string('rating_scale')->default('1-5');
            $table->foreignId('created_by_user_id')->constrained('users');
            $table->timestamps();
        });

        Schema::create('evaluation_responses', function (Blueprint $table) {
            $table->id();
            $table->foreignId('evaluation_form_id')->constrained();
            $table->foreignId('evaluated_by_user_id')->constrained('users');
            $table->foreignId('evaluated_employee_id')->constrained('employees');
            $table->json('responses'); // answers to questions
            $table->timestamps();
            
            $table->index(['evaluation_form_id', 'evaluated_employee_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('evaluation_responses');
        Schema::dropIfExists('evaluation_forms');
    }
};