<nav class="space-y-1" aria-label="Admin navigation">
    <x-admin.button-primary :href="route('admin.dashboard')" aria-current="page" class="w-full justify-start">
        <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="5" rx="1.5"/><rect x="13" y="10" width="8" height="11" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/>
        </svg>
        <span>Dashboard</span>
    </x-admin.button-primary>
</nav>
