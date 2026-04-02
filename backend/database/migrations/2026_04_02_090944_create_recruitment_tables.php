// database/migrations/2026_03_29_000007_create_recruitment_tables.php

<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('job_vacancies', function (Blueprint $table) {
            $table->id();
            $table->string('job_title');
            $table->string('department');
            $table->integer('num_slots')->default(1);
            $table->json('requirements')->nullable();
            $table->enum('status', ['open', 'closed'])->default('open');
            $table->date('posted_date');
            $table->date('closed_date')->nullable();
            $table->timestamps();
        });

        Schema::create('applicants', function (Blueprint $table) {
            $table->id();
            $table->foreignId('job_vacancy_id')->constrained();
            $table->string('full_name');
            $table->string('email');
            $table->string('phone');
            $table->string('resume_path')->nullable();
            $table->enum('status', ['applied', 'shortlisted', 'interviewed', 'accepted', 'rejected'])->default('applied');
            $table->date('applied_date');
            $table->timestamps();
            
            $table->index(['job_vacancy_id', 'status']);
        });

        Schema::create('interviews', function (Blueprint $table) {
            $table->id();
            $table->foreignId('applicant_id')->constrained();
            $table->dateTime('interview_date');
            $table->foreignId('interviewed_by_user_id')->constrained('users');
            $table->text('feedback')->nullable();
            $table->integer('rating')->nullable();
            $table->enum('status', ['scheduled', 'completed', 'pending_result'])->default('scheduled');
            $table->timestamps();
            
            $table->index('interview_date');
        });

        Schema::create('new_hires', function (Blueprint $table) {
            $table->id();
            $table->foreignId('applicant_id')->constrained();
            $table->string('first_name');
            $table->string('last_name');
            $table->string('email');
            $table->string('phone');
            $table->string('position');
            $table->string('department');
            $table->decimal('salary', 12, 2);
            $table->date('start_date');
            $table->text('address')->nullable();
            $table->string('emergency_contact')->nullable();
            $table->enum('status', ['pending', 'onboarded'])->default('pending');
            $table->timestamps();
            
            $table->index('start_date');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('new_hires');
        Schema::dropIfExists('interviews');
        Schema::dropIfExists('applicants');
        Schema::dropIfExists('job_vacancies');
    }
};