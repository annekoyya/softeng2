<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * @property int         $id
 * @property int         $leave_balance_id
 * @property float       $adjustment_days
 * @property string      $reason
 * @property int         $adjusted_by
 * @property \Illuminate\Support\Carbon $created_at
 * @property \Illuminate\Support\Carbon $updated_at
 */
class LeaveBalanceAdjustment extends Model
{
    protected $table = 'leave_balance_adjustments';

    protected $fillable = [
        'leave_balance_id',
        'adjustment_days',
        'reason',
        'adjusted_by',
    ];

    protected $casts = [
        'adjustment_days' => 'decimal:2',
    ];

    // ─── Relationships ────────────────────────────────────────────────────────

    public function leaveBalance(): BelongsTo
    {
        return $this->belongsTo(LeaveBalance::class);
    }

    public function adjustedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'adjusted_by');
    }
}
