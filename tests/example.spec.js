import { expect, test } from '@playwright/test';

test('receives the configured URL', ({ baseURL }) => {
  expect(baseURL).toBeTruthy();
});
