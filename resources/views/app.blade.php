<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title inertia>{{ config('app.name', 'Dashboard') }}</title>
        {{-- No-flash: apply theme/skin/font-size before first paint --}}
        <script>
            (function () {
                var t  = localStorage.getItem('theme') || 'system';
                var s  = localStorage.getItem('skin')  || '';
                var fs = localStorage.getItem('fontSize') || '';
                var dark = t === 'dark' || (t === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
                if (dark) document.documentElement.classList.add('dark');
                if (s)  document.documentElement.dataset.skin     = s;
                if (fs) document.documentElement.dataset.fontSize = fs;
            })();
        </script>
        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx'])
        @inertiaHead
    </head>
    <body class="antialiased">
        @inertia
    </body>
</html>
