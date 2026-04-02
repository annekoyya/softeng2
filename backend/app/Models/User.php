<?php

namespace App\Models;

use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\Relations\HasMany;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
    ];

    // Relationships
    public function employee(): HasOne
    {
        return $this->hasOne(Employee::class);
    }

    public function approvalsGiven(): HasMany
    {
        return $this->hasMany(Payslip::class, 'approved_by_user_id');
    }

    // Scopes
    public function scopeRole($query, $role)
    {
        return $query->where('role', $role);
    }

    public function hasRole($role): bool
    {
        return $this->role === $role;
    }

    public function isAccountant(): bool
    {
        return $this->role === 'Accounting';
    }

    public function isHR(): bool
    {
        return $this->role === 'HR';
    }

    public function isAdmin(): bool
    {
        return $this->role === 'Admin' || $this->role === 'Manager';
    }
}