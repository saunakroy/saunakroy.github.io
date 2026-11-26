import test from 'node:test';
import assert from 'node:assert/strict';
import { getPortfolioRedirect } from '../src/navigation.mjs';

test('old project URLs open selected work and preserve query parameters', () => {
  for (const [path, expected] of [
    ['/projects', '/#work'],
    ['/projects/', '/#work'],
    ['/projects?utm_source=cv&topic=3D%20vision#old', '/?utm_source=cv&topic=3D%20vision#work'],
  ]) assert.equal(getPortfolioRedirect(new URL(path, 'https://saunakroy.github.io')), expected);
});

test('GitHub Pages redirect URLs preserve encoded query values', () => {
  for (const [path, expected] of [
    ['/?/projects', '/#work'],
    ['/?/projects/', '/#work'],
    ['/?/projects&utm_source=cv~and~topic=3D%20vision', '/?utm_source=cv&topic=3D%20vision#work'],
  ]) assert.equal(getPortfolioRedirect(new URL(path, 'https://saunakroy.github.io')), expected);
});

test('homepage section links and unrelated routes are unchanged', () => {
  for (const path of ['/', '/#about', '/?utm_source=cv#contact', '/projects/example', '/?/projects/example', '/?/other']) {
    assert.equal(getPortfolioRedirect(new URL(path, 'https://saunakroy.github.io')), null);
  }
});
