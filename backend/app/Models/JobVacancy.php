<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class JobVacancy extends Model
{
    protected $fillable = [
        'job_title',
        'department',
        'num_slots',
        'requirements',
        'status',
        'posted_date',
        'closed_date',
    ];

    protected $casts = [
        'posted_date' => 'date',
        'closed_date' => 'date',
        'requirements' => 'array',
    ];

    // Relationships
    public function applicants(): HasMany
    {
        return $this->hasMany(Applicant::class);
    }
}