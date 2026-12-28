@props(['label', 'value', 'detail' => null])

<article class="admin-card min-w-0 rounded-xl p-5 shadow-sm sm:p-6">
    <p class="text-sm font-semibold text-[var(--valta-muted)]">{{ $label }}</p>
    <p class="mt-3 text-3xl font-extrabold tracking-tight text-[var(--valta-ink)]">{{ $value }}</p>
    @if ($detail)
        <p class="mt-2 text-xs leading-5 text-[var(--valta-subtle)]">{{ $detail }}</p>
    @endif
</article>
