@extends('layouts.portal')

@section('title', 'Edit profile · Valta')

@section('content')
    <section class="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
        <a class="text-sm font-semibold text-orange-700 hover:text-orange-800" href="{{ route('user.dashboard') }}">← Back to dashboard</a>
        <h1 class="mt-4 text-2xl font-extrabold tracking-tight text-slate-900">Edit profile</h1>

        @if ($errors->any())
            <div role="alert" class="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                <ul class="list-inside list-disc space-y-1">
                    @foreach ($errors->all() as $error)
                        <li>{{ $error }}</li>
                    @endforeach
                </ul>
            </div>
        @endif

        <form class="mt-6 space-y-5" method="post" action="{{ route('user.profile.update') }}">
            @csrf
            @method('patch')
            <div>
                <label class="mb-1.5 block text-sm font-semibold text-slate-800" for="name">Full name</label>
                <input class="w-full rounded-lg border border-slate-300 px-3.5 py-3 text-sm outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-100" id="name" name="name" value="{{ old('name', $user->name) }}" autocomplete="name" required>
            </div>
            <div>
                <label class="mb-1.5 block text-sm font-semibold text-slate-800" for="email">Work email</label>
                <input class="w-full rounded-lg border border-slate-300 px-3.5 py-3 text-sm outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-100" id="email" name="email" type="email" value="{{ old('email', $user->email) }}" autocomplete="email" required>
            </div>
            <button class="w-full rounded-lg bg-orange-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-orange-700 focus:outline-none focus:ring-4 focus:ring-orange-200" type="submit">Save profile</button>
        </form>
    </section>
@endsection
