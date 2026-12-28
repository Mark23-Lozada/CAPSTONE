@props(['label'])

@php($isAdmin = strtolower((string) $label) === 'admin')

<span class="{{ $isAdmin ? 'admin-badge-admin' : 'admin-badge-user' }} inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold">
    {{ ucfirst((string) $label) }}
</span>
