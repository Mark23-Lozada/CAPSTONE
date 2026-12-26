<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#FF8500">
    <title>Sign in · Valta Enterprises</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body>
    {{-- Filled orange upper field, glowing diagonal edge, and subtle particles --}}
    <div class="bg-scene" aria-hidden="true">
        <div class="gold-field"></div>
        <div class="gold-edge-glow"></div>
        <div class="gold-sparkles"></div>
    </div>

    <div class="auth-shell">
        <main class="auth-layout">
            <section class="brand-side" aria-label="Valta Enterprises branding">
                <header class="top-header">
                    <a href="{{ url('/') }}" class="brand-lockup">
                        <span class="brand-logo">
                            <img src="{{ asset('assets/logo.jpg') }}" alt="Valta VT logo">
                        </span>
                        <div class="brand-labels">
                            <p class="brand-name">Valta Enterprises</p>
                            <p class="brand-tagline">And Building Solutions</p>
                        </div>
                    </a>
                </header>
            </section>

            <section class="auth-main" aria-label="Sign in">
                <section id="login" aria-labelledby="login-heading" class="auth-card">
                    <div class="card-brand-mark" aria-hidden="true">
                        <img src="{{ asset('assets/logo.jpg') }}" alt="">
                    </div>
                <div class="auth-intro">
                    <h1 id="login-heading" class="auth-title">Welcome back</h1>
                    <p class="auth-subtitle">Sign in to manage projects, estimates, and schedules.</p>
                </div>

                @if (session('status'))
                    <div role="status" class="alert alert-success">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="10"/>
                            <path d="m9 12 2 2 4-4"/>
                        </svg>
                        <span>{{ session('status') }}</span>
                    </div>
                @endif

                @if (isset($errors) && $errors->any())
                    <div role="alert" class="alert alert-error">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="10"/>
                            <path d="M12 8v4M12 16h.01"/>
                        </svg>
                        <span>{{ $errors->first() }}</span>
                    </div>
                @endif

                @unless (Route::has('login'))
                    <div id="auth-unavailable-notice" role="status" tabindex="-1" class="alert alert-warning hidden">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="10"/>
                            <path d="M12 8v4M12 16h.01"/>
                        </svg>
                        <span>Sign-in is currently unavailable. Please contact your Valta administrator.</span>
                    </div>
                @endunless

                <form
                    @if (Route::has('login'))
                        action="{{ route('login') }}" method="post"
                    @else
                        action="#login" method="post" data-auth-unavailable
                    @endif
                    aria-label="Login form"
                    class="auth-form"
                >
                    @if (Route::has('login'))
                        @csrf
                    @endif

                    <div class="field-group">
                        <div class="field-header">
                            <label for="email" class="field-label">Work email</label>
                        </div>
                        <div class="input-box">
                            <input
                                id="email"
                                name="email"
                                type="email"
                                value="{{ old('email') }}"
                                placeholder="name@valta.com"
                                autocomplete="username"
                                required
                                class="text-input"
                                @if (isset($errors) && $errors->has('email')) aria-invalid="true" @endif
                            >
                        </div>
                    </div>

                    <div class="field-group">
                        <div class="field-header">
                            <label for="password" class="field-label">Password</label>
                            <a
                                href="{{ Route::has('password.request') ? route('password.request') : '#login' }}"
                                @unless (Route::has('password.request')) data-unavailable-trigger @endunless
                                class="forgot-link"
                            >
                                Forgot password?
                            </a>
                        </div>
                        <div class="input-box">
                            <input
                                id="password"
                                name="password"
                                type="password"
                                placeholder="Enter your password"
                                autocomplete="current-password"
                                required
                                class="text-input with-toggle"
                                @if (isset($errors) && $errors->has('password')) aria-invalid="true" @endif
                            >
                            <button
                                type="button"
                                data-toggle-password
                                aria-controls="password"
                                aria-pressed="false"
                                aria-label="Show password"
                                class="toggle-btn"
                            >
                                <svg data-icon-show viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/>
                                    <circle cx="12" cy="12" r="3"/>
                                </svg>
                                <svg data-icon-hide class="hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/>
                                    <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/>
                                    <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/>
                                    <line x1="2" y1="2" x2="22" y2="22"/>
                                </svg>
                            </button>
                        </div>
                    </div>

                    <label class="remember-label">
                        <input
                            type="checkbox"
                            name="remember"
                            class="remember-checkbox"
                            @checked(old('remember'))
                        >
                        Remember this device
                    </label>

                    <button type="submit" class="submit-btn">
                        <span>Sign in</span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <path d="M5 12h14"/>
                            <path d="m12 5 7 7-7 7"/>
                        </svg>
                    </button>
                </form>

                <div class="help-note">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                        <path d="m9 12 2 2 4-4"/>
                    </svg>
                    <span>Need access? <strong>Contact your Valta administrator.</strong></span>
                </div>
                </section>
            </section>
        </main>

        <footer class="auth-footer">
            © {{ date('Y') }} Valta Enterprises &amp; Building Solutions
        </footer>
    </div>
</body>
</html>
