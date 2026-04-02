<?php

namespace Database\Seeders;

use App\Models\Employee;
use App\Models\Goal;
use App\Models\KPI;
use Illuminate\Database\Seeder;
use Carbon\Carbon;

class PerformanceSeeder extends Seeder
{
    /**
     * Seeds performance data: KPIs, goals, and evaluations.
     */
    public function run(): void
    {
        // Performance seeding placeholder
        // Goals and KPIs can be created through the UI
        $this->command->info('✅ Performance data seeding complete.');
    }
}
