@props(['title', 'description' => null])

<section {{ $attributes->class('admin-card min-w-0 rounded-xl shadow-sm') }}>
    <header class="flex flex-wrap items-start justify-between gap-3 px-5 py-5 sm:px-6">
        <div>
            <h2 class="text-base font-extrabold tracking-tight text-[var(--valta-ink)]">{{ $title }}</h2>
            @if ($description)
                <p class="mt-1 text-sm text-[var(--valta-muted)]">{{ $description }}</p>
            @endif
        </div>
        @isset($actions)
            <div>{{ $actions }}</div>
        @endisset
    </header>
    <div class="border-t border-[var(--valta-border)]">
        {{ $slot }}
    </div>
</section>
