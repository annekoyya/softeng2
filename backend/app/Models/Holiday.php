<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Carbon\Carbon;

class Holiday extends Model
{
    protected $fillable = [
        'name',
        'date',
        'type',
        'is_working_day',
        'description',
    ];

    protected $casts = [
        'date' => 'date',
        'is_working_day' => 'boolean',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    // Scopes
    public function scopeRegular($query)
    {
        return $query->where('type', 'regular');
    }

    public function scopeSpecial($query)
    {
        return $query->where('type', 'special');
    }

    public function scopeNonWorkingDays($query)
    {
        return $query->where('is_working_day', false);
    }

    public function scopeForMonth($query, int $month, int $year)
    {
        $startDate = Carbon::create($year, $month, 1);
        $endDate = $startDate->clone()->endOfMonth();
        
        return $query->whereBetween('date', [$startDate, $endDate]);
    }

    public function scopeForYear($query, int $year)
    {
        $startDate = Carbon::create($year, 1, 1);
        $endDate = Carbon::create($year, 12, 31);
        
        return $query->whereBetween('date', [$startDate, $endDate]);
    }

    // Accessors
    public function getMultiplierAttribute(): float
    {
        return $this->type === 'regular' ? 1.50 : 1.30;
    }

    public function getTypeLabel(): string
    {
        return $this->type === 'regular' ? 'National Holiday (1.50x)' : 'Special Holiday (1.30x)';
    }
}