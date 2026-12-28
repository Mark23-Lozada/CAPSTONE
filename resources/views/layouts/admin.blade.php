<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>@yield('title', 'Admin dashboard · Valta')</title>
    @vite('resources/css/portal.css')
</head>
<body class="portal-shell">
    <aside class="admin-sidebar fixed inset-y-0 left-0 z-30 hidden w-64 flex-col px-4 py-5 lg:flex">
        <a class="mb-8 flex items-center gap-3 rounded-lg px-2 py-1" href="{{ route('admin.dashboard') }}">
            <span class="admin-brand-logo" aria-hidden="true"><img src="{{ asset('assets/logo.jpg') }}" alt=""></span>
            <span class="min-w-0 text-sm font-extrabold leading-tight tracking-tight text-[var(--valta-ink)]">Valta Enterprises</span>
        </a>

        <p class="mb-2 px-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--valta-subtle)]">Administration</p>
        <x-admin.sidebar-navigation />
        <div class="mt-auto border-t border-[var(--valta-border)] px-3 pt-4 text-xs leading-5 text-[var(--valta-subtle)]">
            Valta Enterprises<br>Building Solutions
        </div>
    </aside>

    <div class="min-h-screen lg:pl-64">
        <header class="admin-topbar sticky top-0 z-20">
            <div class="flex min-h-20 items-center justify-between gap-4 px-4 py-3 sm:px-7 lg:px-9">
                <div class="flex min-w-0 items-center gap-3">
                    <details class="relative lg:hidden">
                        <summary class="admin-menu-trigger flex h-10 cursor-pointer list-none items-center gap-2 rounded-lg border border-[var(--valta-border)] px-3 text-sm font-semibold text-[var(--valta-ink)]">
                            <span aria-hidden="true">☰</span><span>Menu</span>
                        </summary>
                        <nav class="admin-menu-panel absolute left-0 top-12 z-40 w-64 rounded-xl p-3 shadow-lg" aria-label="Admin navigation">
                            <x-admin.sidebar-navigation />
                        </nav>
                    </details>
                    <div class="min-w-0">
                        <p class="hidden text-xs font-semibold uppercase tracking-[0.14em] text-[var(--valta-subtle)] sm:block">Valta Enterprises</p>
                        <h1 class="truncate text-lg font-extrabold tracking-tight text-[var(--valta-ink)] sm:mt-0.5 sm:text-xl">@yield('page-title', 'Admin dashboard')</h1>
                    </div>
                </div>

                <div class="flex shrink-0 items-center gap-2 sm:gap-4">
                    <div class="hidden text-right sm:block">
                        <p class="max-w-44 truncate text-sm font-bold text-[var(--valta-ink)]">{{ auth()->user()->name }}</p>
                        <p class="text-xs text-[var(--valta-muted)]">Administrator</p>
                    </div>
                    <form method="post" action="{{ route('logout') }}">
                        @csrf
                        <x-admin.button-secondary type="submit">Sign out</x-admin.button-secondary>
                    </form>
                </div>
            </div>
        </header>

        <main class="mx-auto w-full max-w-7xl px-4 py-7 sm:px-7 sm:py-9 lg:px-9">
            @if (session('status'))
                <div role="status" class="mb-6 rounded-xl border border-[var(--valta-border)] bg-[var(--valta-surface)] px-4 py-3 text-sm font-semibold text-[var(--valta-ink)]">
                    {{ session('status') }}
                </div>
            @endif
            @yield('content')
        </main>
    </div>
</body>
</html>
