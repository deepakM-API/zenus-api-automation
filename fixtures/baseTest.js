import { test as base, expect } from '@playwright/test';
import { ApiClient } from '../utils/apiClient.js';

export const test = base.extend({
  token: [async ({ playwright }, use) => {
    const ctx = await playwright.request.newContext();
    const res = await ctx.post(
      // `https://login.microsoftonline.com/${process.env.TENANT_ID}/oauth2/v2.0/token`,
      `https://api.dev.zenus.io/login/oauth2/v2.0/token`,
      {
        form: {
          grant_type: 'client_credentials',
          client_id: process.env.CLIENT_ID,
          client_secret: process.env.CLIENT_SECRET,
          scope: process.env.SCOPE,
        },
      }
    );
    expect(res.status(), 'token request should succeed').toBe(200);
    const { access_token } = await res.json();
    await use(access_token);
    // console.log("generated token: ", access_token);
    await ctx.dispose();
  }, { scope: 'worker' }],

  client: async ({ request, token }, use) => {
    await use(new ApiClient(request, token));
  },
});

export { expect };
