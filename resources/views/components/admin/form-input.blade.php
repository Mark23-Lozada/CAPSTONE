@props(['name', 'label', 'type' => 'text', 'value' => null, 'autocomplete' => null])

<div {{ $attributes->only('class') }}>
    <label class="mb-1.5 block text-sm font-semibold text-[var(--valta-ink)]" for="{{ $name }}">{{ $label }}</label>
    <input
        class="admin-field w-full rounded-lg px-3.5 py-2.5 text-sm outline-none transition focus-visible:outline-none"
        id="{{ $name }}"
        name="{{ $name }}"
        type="{{ $type }}"
        value="{{ old($name, $value) }}"
        @if ($autocomplete) autocomplete="{{ $autocomplete }}" @endif
        {{ $attributes->except('class') }}
    >
    @error($name)
        <p class="mt-1.5 text-sm font-semibold text-[var(--valta-orange-deep)]" role="alert">{{ $message }}</p>
    @enderror
</div>
