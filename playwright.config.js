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
            name: 'Create-Private-Person',
            testMatch: /CreatePrivatePerson\.spec\.js/,
        },
        {
            name: 'Create-Legal-Person',
            testMatch: /CreateLegalPerson\.spec\.js/,
        }
    ],
});