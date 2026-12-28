@extends('layouts.admin')

@section('title', 'Admin dashboard · Valta')
@section('page-title', 'Admin dashboard')

@section('content')
    <div class="space-y-7">
        <section aria-labelledby="dashboard-overview-heading">
            <div class="mb-4">
                <h2 id="dashboard-overview-heading" class="text-base font-extrabold tracking-tight text-[var(--valta-ink)]">Overview</h2>
                <p class="mt-1 text-sm text-[var(--valta-muted)]">Current account totals from the users table.</p>
            </div>
            <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                <x-admin.stat-card label="Total users" :value="number_format($stats['total'])" detail="All registered accounts" />
                <x-admin.stat-card label="Administrators" :value="number_format($stats['admins'])" detail="Accounts with admin access" />
                <x-admin.stat-card label="Standard users" :value="number_format($stats['users'])" detail="Accounts with user access" />
            </div>
        </section>

        <x-admin.content-card title="Recent users" description="The latest accounts registered in Valta.">
            <x-admin.data-table :items="$recentUsers" empty-title="No users yet" empty-description="Registered accounts will appear here.">
                <x-slot:head>
                    <tr>
                        <th class="px-5 py-3.5 font-bold sm:px-6" scope="col">Name</th>
                        <th class="px-5 py-3.5 font-bold sm:px-6" scope="col">Email</th>
                        <th class="px-5 py-3.5 font-bold sm:px-6" scope="col">Role</th>
                        <th class="px-5 py-3.5 font-bold sm:px-6" scope="col">Joined</th>
                    </tr>
                </x-slot:head>

                @foreach ($recentUsers as $recentUser)
                    <tr>
                        <td class="px-5 py-4 font-semibold text-[var(--valta-ink)] sm:px-6">{{ $recentUser->name }}</td>
                        <td class="px-5 py-4 text-[var(--valta-muted)] sm:px-6">{{ $recentUser->email }}</td>
                        <td class="px-5 py-4 sm:px-6"><x-admin.status-badge :label="$recentUser->role->value" /></td>
                        <td class="px-5 py-4 text-[var(--valta-muted)] sm:px-6">{{ $recentUser->created_at?->format('M j, Y') }}</td>
                    </tr>
                @endforeach
            </x-admin.data-table>
        </x-admin.content-card>
    </div>
@endsection
