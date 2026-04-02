<?php

namespace Database\Seeders;

use App\Models\Employee;
use App\Models\TrainingCourse;
use App\Models\TrainingAssignment;
use Illuminate\Database\Seeder;
use Carbon\Carbon;

class TrainingSeeder extends Seeder
{
    /**
     * Seeds training courses and assignments.
     */
    public function run(): void
    {
        // Training Courses
        $courses = [
            [
                'title'            => 'Hotel Operations Orientation',
                'category'         => 'Orientation',
                'description'      => 'Introduction to hotel policies, procedures, and culture',
                'duration_hours'   => 8,
                'validity_months'  => null,
                'is_mandatory'     => true,
            ],
            [
                'title'            => 'Front Desk Procedures',
                'category'         => 'Guest Relations',
                'description'      => 'Complete guide to check-in, check-out, and guest management',
                'duration_hours'   => 16,
                'validity_months'  => 12,
                'is_mandatory'     => true,
            ],
            [
                'title'            => 'Fire Safety & Emergency Procedures',
                'category'         => 'Safety & Emergency',
                'description'      => 'Emergency protocols, evacuation procedures, fire safety',
                'duration_hours'   => 4,
                'validity_months'  => 12,
                'is_mandatory'     => true,
            ],
            [
                'title'            => 'Food Safety & Hygiene HACCP',
                'category'         => 'Food Safety',
                'description'      => 'Food handling, storage, and contamination prevention',
                'duration_hours'   => 8,
                'validity_months'  => 24,
                'is_mandatory'     => true,
            ],
            [
                'title'            => 'Customer Service Excellence',
                'category'         => 'Guest Relations',
                'description'      => 'Soft skills for exceptional guest experiences',
                'duration_hours'   => 12,
                'validity_months'  => null,
                'is_mandatory'     => false,
            ],
            [
                'title'            => 'Leadership & Management Skills',
                'category'         => 'Leadership',
                'description'      => 'Team management, delegation, and performance monitoring',
                'duration_hours'   => 24,
                'validity_months'  => null,
                'is_mandatory'     => false,
            ],
            [
                'title'            => 'Microsoft Excel for Hospitality',
                'category'         => 'IT Systems',
                'description'      => 'Spreadsheet analysis and reporting for hospitality professionals',
                'duration_hours'   => 8,
                'validity_months'  => null,
                'is_mandatory'     => false,
            ],
            [
                'title'            => 'Sexual Harassment Prevention',
                'category'         => 'HR Policies',
                'description'      => 'Workplace conduct and harassment prevention training',
                'duration_hours'   => 2,
                'validity_months'  => 12,
                'is_mandatory'     => true,
            ],
        ];

        foreach ($courses as $courseData) {
            TrainingCourse::firstOrCreate(
                ['title' => $courseData['title']],
                $courseData
            );
        }

        // Training Assignments
        $employees = Employee::where('status', 'active')->limit(12)->get();
        $allCourses = TrainingCourse::all();

        foreach ($employees as $index => $employee) {
            // Assign mandatory courses
            $mandatory = $allCourses->where('is_mandatory', true);

            foreach ($mandatory as $course) {
                // Vary the status
                $statuses = ['completed', 'in_progress', 'assigned', 'expired'];
                $status = $statuses[$index % count($statuses)];

                TrainingAssignment::firstOrCreate([
                    'employee_id' => $employee->id,
                    'course_id'   => $course->id,
                ], [
                    'status'            => $status,
                    'assigned_date'     => Carbon::now()->subDays(rand(10, 60)),
                    'due_date'          => Carbon::now()->addDays(rand(10, 60)),
                    'completed_date'    => $status === 'completed' ? Carbon::now()->subDays(rand(1, 30)) : null,
                    'expires_at'        => $course->validity_months ? Carbon::now()->addMonths($course->validity_months) : null,
                    'score'             => $status === 'completed' ? rand(75, 100) : null,
                    'notes'             => match($status) {
                        'completed' => 'Successfully completed',
                        'in_progress' => 'Currently attending course',
                        'assigned' => 'Pending start',
                        'expired' => 'Refresh training required',
                    },
                ]);
            }

            // Assign some optional courses randomly
            $optional = $allCourses->where('is_mandatory', false)->random(rand(1, 3));
            foreach ($optional as $course) {
                TrainingAssignment::firstOrCreate([
                    'employee_id' => $employee->id,
                    'course_id'   => $course->id,
                ], [
                    'status'         => rand(0, 1) ? 'completed' : 'assigned',
                    'assigned_date'  => Carbon::now()->subDays(rand(5, 45)),
                    'due_date'       => Carbon::now()->addDays(rand(5, 45)),
                    'completed_date' => rand(0, 1) ? Carbon::now()->subDays(rand(1, 20)) : null,
                    'score'          => rand(0, 1) ? rand(80, 95) : null,
                    'notes'          => 'Professional development course',
                ]);
            }
        }

        $this->command->info('✅ Training data seeded successfully.');
    }
}
