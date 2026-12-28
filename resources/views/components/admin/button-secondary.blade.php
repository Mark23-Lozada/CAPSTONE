@props(['href' => null, 'type' => 'button'])

@php($buttonClasses = 'admin-btn-secondary inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-sm font-bold transition focus-visible:outline-none')

@if ($href)
    <a href="{{ $href }}" {{ $attributes->class($buttonClasses) }}>{{ $slot }}</a>
@else
    <button type="{{ $type }}" {{ $attributes->class($buttonClasses) }}>{{ $slot }}</button>
@endif
