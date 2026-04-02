<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Holiday;
use Carbon\Carbon;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Create Admin User
        User::create([
            'name' => 'Admin User',
            'email' => 'admin@bluelotus.com',
            'password' => Hash::make('Admin@1234'),
            'role' => 'Admin',
        ]);

        // Create HR User
        User::create([
            'name' => 'HR Staff',
            'email' => 'hr@bluelotus.com',
            'password' => Hash::make('HR@1234'),
            'role' => 'HR',
        ]);

        // Create Accounting User
        User::create([
            'name' => 'Accounting Staff',
            'email' => 'accounting@bluelotus.com',
            'password' => Hash::make('Accounting@1234'),
            'role' => 'Accounting',
        ]);

        // // Create sample holidays for 2026
        // $holidays = [
        //     ['date' => '2026-01-01', 'name' => 'New Year', 'type' => 'regular'],
        //     ['date' => '2026-02-10', 'name' => 'EDSA Revolution', 'type' => 'regular'],
        //     ['date' => '2026-02-11', 'name' => 'Mardi Gras', 'type' => 'special'],
        //     ['date' => '2026-02-25', 'name' => 'EDSA Revolution', 'type' => 'regular'],
        //     ['date' => '2026-04-09', 'name' => 'Araw ng Kagitingan', 'type' => 'regular'],
        //     ['date' => '2026-04-10', 'name' => 'Good Friday', 'type' => 'regular'],
        //     ['date' => '2026-04-11', 'name' => 'Black Saturday', 'type' => 'special'],
        //     ['date' => '2026-06-12', 'name' => 'Independence Day', 'type' => 'regular'],
        //     ['date' => '2026-08-21', 'name' => 'Ninoy Aquino Day', 'type' => 'regular'],
        //     ['date' => '2026-11-01', 'name' => 'All Saints\' Day', 'type' => 'regular'],
        //     ['date' => '2026-11-30', 'name' => 'Bonifacio Day', 'type' => 'regular'],
        //     ['date' => '2026-12-25', 'name' => 'Christmas', 'type' => 'regular'],
        //     ['date' => '2026-12-30', 'name' => 'Rizal Day', 'type' => 'regular'],
        // ];

        // foreach ($holidays as $holiday) {
        //     Holiday::create($holiday);
        // }

        $this->command->info('Database seeded successfully!');
    }
}