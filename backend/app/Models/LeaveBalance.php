<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class LeaveBalance extends Model
{
    protected $fillable = [
        'employee_id',
        'year',
        'vacation_balance',
        'vacation_used',
        'sick_balance',
        'sick_used',
        'emergency_balance',
        'emergency_used',
        'last_updated',
    ];

    protected $casts = [
        'last_updated' => 'datetime',
    ];

    // Relationships
    public function employee(): BelongsTo
    {
        return $this->belongsTo(Employee::class);
    }

    // Scopes
    public function scopeForYear($query, $year)
    {
        return $query->where('year', $year);
    }

    public function scopeForEmployee($query, $employeeId)
    {
        return $query->where('employee_id', $employeeId);
    }

    // Accessors
    public function getVacationRemainingAttribute(): int
    {
        return $this->vacation_balance - $this->vacation_used;
    }

    public function getSickRemainingAttribute(): int
    {
        return $this->sick_balance - $this->sick_used;
    }

    public function getEmergencyRemainingAttribute(): int
    {
        return $this->emergency_balance - $this->emergency_used;
    }
}