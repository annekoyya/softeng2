<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Interview extends Model
{
    protected $fillable = [
        'applicant_id',
        'interview_date',
        'interviewed_by_user_id',
        'feedback',
        'rating',
        'status',
    ];

    protected $casts = [
        'interview_date' => 'datetime',
    ];

    // Relationships
    public function applicant(): BelongsTo
    {
        return $this->belongsTo(Applicant::class);
    }

    public function interviewedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'interviewed_by_user_id');
    }
}