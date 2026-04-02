<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class NewHire extends Model
{
    protected $fillable = [
        'applicant_id',
        'first_name',
        'last_name',
        'email',
        'phone',
        'position',
        'department',
        'salary',
        'start_date',
        'address',
        'emergency_contact',
        'status',
    ];

    protected $casts = [
        'start_date' => 'date',
    ];

    // Relationships
    public function applicant(): BelongsTo
    {
        return $this->belongsTo(Applicant::class);
    }
}