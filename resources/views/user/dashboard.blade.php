@extends('layouts.portal')

@section('title', 'User dashboard · Valta')

@section('content')
    <section>
        <p class="text-xs font-bold uppercase tracking-[0.18em] text-orange-700">Valta workspace</p>
        <h1 class="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">Welcome, {{ $user->name }}</h1>
        <p class="mt-2 text-slate-600">Your user workspace is ready.</p>

        <div class="mt-8 grid gap-5 sm:grid-cols-2">
            <article class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 class="text-lg font-bold text-slate-900">Your account</h2>
                <p class="mt-2 text-sm text-slate-600">{{ $user->email }}</p>
                <a class="mt-5 inline-flex rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-orange-700" href="{{ route('user.profile.edit') }}">Edit profile</a>
            </article>
        </div>
    </section>
@endsection
