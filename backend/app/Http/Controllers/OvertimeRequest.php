<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Carbon\Carbon;

class OvertimeRequest extends Model
{
    protected $fillable = [
        'employee_id',
        'date',
        'hours_worked',
        'day_type',
        'status',
        'calculated_pay',
        'approved_at',
        'rejected_at',
        'rejection_reason',
        'approved_by_user_id',
        'rejected_by_user_id',
    ];

    protected $casts = [
        'date' => 'date',
        'hours_worked' => 'float',
        'calculated_pay' => 'float',
        'approved_at' => 'datetime',
        'rejected_at' => 'datetime',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    // Relationships
    public function employee(): BelongsTo
    {
        return $this->belongsTo(Employee::class);
    }

    public function approvedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'approved_by_user_id');
    }

    public function rejectedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'rejected_by_user_id');
    }

    // Scopes
    public function scopeApproved($query)
    {
        return $query->where('status', 'approved');
    }

    public function scopePending($query)
    {
        return $query->where('status', 'pending');
    }

    public function scopeRejected($query)
    {
        return $query->where('status', 'rejected');
    }

    public function scopeForPeriod($query, $startDate, $endDate)
    {
        return $query->whereBetween('date', [$startDate, $endDate]);
    }

    // Accessors
    public function getDayTypeLabel(): string
    {
        return match($this->day_type) {
            'regular' => 'Regular Day (1.25x)',
            'rest_day' => 'Rest Day (1.30x)',
            'special_holiday' => 'Special Holiday (1.30x)',
            'regular_holiday' => 'Regular Holiday (1.50x)',
            default => 'Regular'
        };
    }

    public function getMultiplier(): float
    {
        return match($this->day_type) {
            'regular' => 1.25,
            'rest_day' => 1.30,
            'special_holiday' => 1.30,
            'regular_holiday' => 1.50,
            default => 1.25
        };
    }
}