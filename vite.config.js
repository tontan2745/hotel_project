import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';

export default defineConfig({
    plugins: [
        laravel({
            input: [
                'resources/sass/app.scss',
                'resources/js/app.js',
            ],
            refresh: true,
        }),
    ],
    build: {
        outDir: 'public/build',
        manifest: true,
        rollupOptions: {
            input: '/resources/js/app.js', // หรือไฟล์เริ่มต้นของคุณ
            input: '/resources/scss/app.scss', // หรือไฟล์เริ่มต้นของคุณ
        },
    },
});
