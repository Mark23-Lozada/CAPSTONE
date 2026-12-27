/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: 'class',
    content: [
        './src/**/*.{js,jsx,ts,tsx}',
        './app/**/*.{js,jsx,ts,tsx}',
        './components/**/*.{js,jsx,ts,tsx}',
    ],
    presets: [require('nativewind/preset')],
    theme: {
        extend: {
            colors: {
                brand: '#FF8C00',
                primary: '#0B4A8F',
                navy: {
                    DEFAULT: '#0A1F3D',
                    dark: '#0A1F3D',
                    mid: '#12376B', // guessed value, replace with your original
                },
                ink: '#0f172a',
                muted: '#94a3b8',
                field: '#F3F5F4',
            },
        },
    },
    plugins: [],
};