import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vitest/config';
import { sveltepress } from '@sveltepress/vite';
import { svelteTesting } from '@testing-library/svelte/vite';
import { siteConfig, themeConfig } from './sveltepress/config.js';

export default defineConfig({
    plugins: [
        sveltepress({
            svelteKitOptions: {
                // Consult https://svelte.dev/docs/kit/integrations
                // for more information about preprocessors
                preprocess: vitePreprocess(),
                extensions: ['.svelte', '.md'],
                // adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
                // If your environment is not supported, or you settled on a specific environment, switch out the adapter.
                // See https://svelte.dev/docs/kit/adapters for more information about adapters.
                adapter: adapter({ fallback: 'index.html' }),
                alias: { $test: 'src/lib/testing' },
                files: { appTemplate: 'src/index.html' }
            },
            siteConfig,
            theme: themeConfig
        }),
        svelteTesting()
    ],

    test: {
        environment: 'jsdom',
        globals: true,
        include: ['src/**/*.{test,spec}.{js,ts}'],
        pool: 'threads',
        isolate: true
    }
});
