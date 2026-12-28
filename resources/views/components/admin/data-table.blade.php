@props(['items', 'emptyTitle' => 'No records', 'emptyDescription' => 'There is nothing to display yet.'])

<div class="overflow-x-auto">
    @if ($items->isEmpty())
        <div class="px-6 py-12 text-center" role="status">
            <p class="font-bold text-[var(--valta-ink)]">{{ $emptyTitle }}</p>
            <p class="mt-1 text-sm text-[var(--valta-muted)]">{{ $emptyDescription }}</p>
        </div>
    @else
        <table class="admin-table w-full min-w-[40rem] border-collapse text-left text-sm">
            <thead class="bg-[var(--valta-bg)] text-xs font-bold uppercase tracking-wider">
                {{ $head ?? '' }}
            </thead>
            <tbody class="divide-y divide-[var(--valta-border)]">
                {{ $slot }}
            </tbody>
        </table>
    @endif
</div>
