<?php

namespace Database\Seeders;

use App\Models\JobPosting;
use App\Models\Applicant;
use App\Models\Interview;
use App\Models\JobOffer;
use Illuminate\Database\Seeder;
use Carbon\Carbon;

class RecruitmentSeeder extends Seeder
{
    /**
     * Seeds recruitment data: job postings, applicants, interviews, and offers.
     */
    public function run(): void
    {
        // Job Postings
        $jobs = [
            [
                'title'             => 'Front Desk Manager',
                'department'        => 'Front Office',
                'description'       => 'Manage front desk operations and guest services',
                'employment_type'   => 'full_time',
                'location'          => 'Blue Lotus Hotel, Davao City',
                'salary_min'        => 28000,
                'salary_max'        => 35000,
                'requirements'      => 'BS Hospitality Management, 5 years experience, Strong leadership',
                'slots'             => 1,
                'status'            => 'open',
                'posted_by'         => 1,
                'closes_at'         => Carbon::now()->addDays(15),
            ],
            [
                'title'             => 'Housekeeping Supervisor',
                'department'        => 'Housekeeping',
                'description'       => 'Oversee housekeeping team and room maintenance',
                'employment_type'   => 'full_time',
                'location'          => 'Blue Lotus Hotel, Davao City',
                'salary_min'        => 22000,
                'salary_max'        => 28000,
                'requirements'      => 'High School Grad, 3 years housekeeping experience, Leadership skills',
                'slots'             => 2,
                'status'            => 'open',
                'posted_by'         => 1,
                'closes_at'         => Carbon::now()->addDays(25),
            ],
            [
                'title'             => 'Chef de Partie',
                'department'        => 'Kitchen',
                'description'       => 'Lead kitchen station and food preparation',
                'employment_type'   => 'full_time',
                'location'          => 'Blue Lotus Hotel, Davao City',
                'salary_min'        => 25000,
                'salary_max'        => 32000,
                'requirements'      => 'Culinary graduate, 4 years culinary experience, HACCP certification',
                'slots'             => 1,
                'status'            => 'closed',
                'posted_by'         => 1,
                'closes_at'         => Carbon::now()->subDays(30),
            ],
            [
                'title'             => 'Guest Relations Officer',
                'department'        => 'Front Office',
                'description'       => 'Handle guest inquiries and complaints',
                'employment_type'   => 'full_time',
                'location'          => 'Blue Lotus Hotel, Davao City',
                'salary_min'        => 18000,
                'salary_max'        => 22000,
                'requirements'      => 'Excellent communication, 2 years customer service, Bilingual preferred',
                'slots'             => 2,
                'status'            => 'open',
                'posted_by'         => 1,
                'closes_at'         => Carbon::now()->addDays(20),
            ],
        ];

        foreach ($jobs as $jobData) {
            JobPosting::firstOrCreate(
                ['title' => $jobData['title'], 'department' => $jobData['department']],
                $jobData
            );
        }

        // Applicants
        $frontDeskJob = JobPosting::where('title', 'Front Desk Manager')->first();
        $housekeepingJob = JobPosting::where('title', 'Housekeeping Supervisor')->first();

        $applicants = [
            [
                'job_posting_id' => $frontDeskJob->id ?? 1,
                'first_name'     => 'Patricia',
                'last_name'      => 'Martinez',
                'email'          => 'patricia.martinez@email.com',
                'phone'          => '09171234567',
                'source'         => 'online',
                'status'         => 'interview',
                'cover_letter'   => 'Experienced front desk manager with 8 years in hospitality',
                'rating'         => 4,
                'applied_at'     => Carbon::now()->subDays(15),
            ],
            [
                'job_posting_id' => $frontDeskJob->id ?? 1,
                'first_name'     => 'Ricardo',
                'last_name'      => 'Santos',
                'email'          => 'ricardo.santos@email.com',
                'phone'          => '09181234567',
                'source'         => 'referral',
                'status'         => 'screening',
                'cover_letter'   => 'Current front desk agent looking for management opportunity',
                'rating'         => 3,
                'applied_at'     => Carbon::now()->subDays(8),
            ],
            [
                'job_posting_id' => $housekeepingJob->id ?? 2,
                'first_name'     => 'Rosa',
                'last_name'      => 'Flores',
                'email'          => 'rosa.flores@email.com',
                'phone'          => '09191234567',
                'source'         => 'walk_in',
                'status'         => 'applied',
                'cover_letter'   => 'Housekeeping supervisor with 5 years experience',
                'rating'         => 3,
                'applied_at'     => Carbon::now()->subDays(3),
            ],
            [
                'job_posting_id' => $frontDeskJob->id ?? 1,
                'first_name'     => 'Michael',
                'last_name'      => 'Johnson',
                'email'          => 'michael.johnson@email.com',
                'phone'          => '09201234567',
                'source'         => 'online',
                'status'         => 'offer',
                'cover_letter'   => 'Senior front desk manager ready to lead your team',
                'rating'         => 5,
                'applied_at'     => Carbon::now()->subDays(20),
            ],
            [
                'job_posting_id' => $housekeepingJob->id ?? 2,
                'first_name'     => 'Jennifer',
                'last_name'      => 'Lee',
                'email'          => 'jennifer.lee@email.com',
                'phone'          => '09211234567',
                'source'         => 'online',
                'status'         => 'hired',
                'cover_letter'   => 'Housekeeping professional with management experience',
                'rating'         => 5,
                'applied_at'     => Carbon::now()->subDays(45),
            ],
        ];

        foreach ($applicants as $applicantData) {
            Applicant::firstOrCreate(
                ['email' => $applicantData['email']],
                $applicantData
            );
        }

        // Interviews
        $patricia = Applicant::where('email', 'patricia.martinez@email.com')->first();
        if ($patricia) {
            Interview::firstOrCreate([
                'applicant_id' => $patricia->id,
                'scheduled_at' => Carbon::now()->addDays(3)->setTime(10, 0),
            ], [
                'interview_type'  => 'phone',
                'location'        => 'HR Office',
                'interviewer_id'  => 1,
                'result'          => 'pending',
                'feedback'        => 'Initial phone screening scheduled',
            ]);
        }

        // Job Offers
        $michael = Applicant::where('email', 'michael.johnson@email.com')->first();
        if ($michael) {
            JobOffer::firstOrCreate([
                'applicant_id'   => $michael->id,
                'job_posting_id' => $michael->job_posting_id,
            ], [
                'offered_salary' => 34000,
                'start_date'     => Carbon::now()->addDays(30),
                'status'         => 'pending',
                'expires_at'     => Carbon::now()->addDays(7),
                'offered_by'     => 1,
                'notes'          => 'Great candidate, competitive offer prepared',
            ]);
        }

        $this->command->info('✅ Recruitment data seeded successfully.');
    }
}

