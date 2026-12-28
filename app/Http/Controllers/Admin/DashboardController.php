<?php

namespace App\Http\Controllers\Admin;

use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\View\View;

class DashboardController extends Controller
{
    public function __invoke(Request $request): View
    {
        $stats = [
            'total' => User::query()->count(),
            'admins' => User::query()->where('role', UserRole::Admin->value)->count(),
            'users' => User::query()->where('role', UserRole::User->value)->count(),
        ];

        $recentUsers = User::query()
            ->latest('created_at')
            ->latest('id')
            ->limit(8)
            ->get(['id', 'name', 'email', 'role', 'created_at']);

        return view('admin.dashboard', [
            'user' => $request->user(),
            'stats' => $stats,
            'recentUsers' => $recentUsers,
        ]);
    }
}
