import 'dotenv/config';
import { defineConfig } from '@playwright/test';

export default defineConfig({
    testDir: './tests',
    timeout: 30000,
    retries: process.env.CI ? 0 : 0,
    reporter: [['list'], ['html', { open: 'never' }]],
    use: {
        baseURL: process.env.BASE_URL || '[https://api.dev.zenus.io](https://api.dev.zenus.io)',
        extraHTTPHeaders: { Accept: 'application/json' },
    },
    projects: [
        {
            name: 'Create-Person',
            testMatch: /CreatePrivatePerson\.spec\.js/,
        },
         {
            name: 'Get Person Details',
            testMatch: /Persons\.spec\.js/,
            dependencies: ['Create-Person'],
        },
    ],
});