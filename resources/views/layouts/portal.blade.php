<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>@yield('title', 'Valta Workspace')</title>
    @vite('resources/css/portal.css')
</head>
<body class="min-h-screen bg-slate-100 font-sans text-slate-900 antialiased">
    <header class="border-b border-slate-200 bg-white">
        <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4">
            @auth
                <a class="text-lg font-extrabold tracking-tight text-slate-900" href="{{ auth()->user()->role === \App\Enums\UserRole::Admin ? route('admin.dashboard') : route('user.dashboard') }}">
                    Valta <span class="text-orange-600">Workspace</span>
                </a>
                <div class="flex items-center gap-4 text-sm">
                    <span class="hidden text-slate-600 sm:inline">{{ auth()->user()->name }}</span>
                    <form method="post" action="{{ route('logout') }}">
                        @csrf
                        <button class="rounded-lg border border-slate-300 px-3 py-2 font-semibold text-slate-700 hover:bg-slate-50" type="submit">Sign out</button>
                    </form>
                </div>
            @else
                <a class="text-lg font-extrabold tracking-tight text-slate-900" href="{{ route('login') }}">
                    Valta <span class="text-orange-600">Workspace</span>
                </a>
                <a class="text-sm font-semibold text-orange-700 hover:text-orange-800" href="{{ route('login') }}">Sign in</a>
            @endauth
        </div>
    </header>

    <main class="mx-auto w-full max-w-6xl px-5 py-10 sm:py-14">
        @if (session('status'))
            <div role="status" class="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
                {{ session('status') }}
            </div>
        @endif

        @yield('content')
    </main>
</body>
</html>
