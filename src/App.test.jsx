import { render, screen } from '@testing-library/react';
import { beforeEach, expect, test, vi } from 'vitest';
import App from './App';

beforeEach(() => {
  window.location.hash = '';
  global.fetch = vi.fn(() =>
    Promise.resolve({
      ok: true,
      text: () => Promise.resolve('The beach safety flags are yellow.'),
    })
  );
});

test('renders Florida Emerald Coast home page with all three beach regions', async () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { name: /Live Beach Flags & Coastal Guide/i })
  ).toBeInTheDocument();
  expect(screen.getAllByText(/Destin/i).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/South Walton/i).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/Panama City Beach/i).length).toBeGreaterThan(0);
});

test('renders About, Contact, and Privacy links', () => {
  render(<App />);
  expect(screen.getAllByRole('link', { name: /^About$/i }).length).toBeGreaterThan(0);
  expect(screen.getAllByRole('link', { name: /^Contact$/i }).length).toBeGreaterThan(0);
  expect(screen.getByRole('link', { name: /Privacy Policy/i })).toBeInTheDocument();
});
