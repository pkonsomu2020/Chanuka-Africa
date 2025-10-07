/**
 * @fileoverview Tests for <Navbar />
 */
import { vi, describe, test, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Navbar from '@/components/Navbar';
import { MemoryRouter } from 'react-router-dom';

/* ────── mocks ────────────────────────────────────────── */
vi.mock('lucide-react', () => ({
  Menu: props => <svg aria-label="menu" {...props} />,
  X:    props => <svg aria-label="close" {...props} />,
}));
vi.mock('../assets/logos/logo.png', () => ({ default: 'logo.png' }));

/* ────── helpers ──────────────────────────────────────── */
const renderNav = () =>
  render(
    <MemoryRouter>
      <Navbar />
    </MemoryRouter>
  );

/* reset scroll & body before each test */
beforeEach(() => {
  Object.defineProperty(window, 'scrollY', { writable: true, value: 0 });
  document.body.classList.remove('overflow-hidden');
});

/* ────── test suite ───────────────────────────────────── */
describe('<Navbar />', () => {
  test('renders logo and desktop nav links', () => {
    renderNav();

    expect(screen.getByAltText(/logo/i)).toHaveAttribute('src', expect.stringContaining('logo.png'));

    ['Home', 'About', 'Our Programs', 'Gallery', 'Contact Us'].forEach(label => {
    const links = screen.getAllByRole('link', { name: label });
    expect(links.length).toBeGreaterThanOrEqual(1);
  });

  });

  test('opens & closes mobile menu; locks body scroll', async () => {
    const user = userEvent.setup();
    renderNav();

    // open via "menu" button
    const openBtn = screen.getByRole('button', { name: 'menu' });
    await user.click(openBtn);

    // body should be locked
    expect(document.body).toHaveClass('overflow-hidden');

    // find the mobile menu via the second 'Home' link
    const mobileMenu = screen.getByTestId('mobile-nav');
    expect(mobileMenu).toHaveClass('translate-x-0');

    // close button inside mobile menu
    const closeBtn = within(mobileMenu).getByRole('button', { name: /close/i });
    await user.click(closeBtn);

    expect(mobileMenu).toHaveClass('translate-x-full');
    expect(document.body).not.toHaveClass('overflow-hidden');
  });

  test('adds bg-nav class & shrinks logo when scrolled past 50px', () => {
    renderNav();
    const nav = screen.getByRole('navigation');

    window.scrollY = 100;
    fireEvent.scroll(window);

    expect(nav).toHaveClass('bg-nav');
    expect(screen.getByAltText(/logo/i).className).toMatch(/scale-90/);

    window.scrollY = 0;
    fireEvent.scroll(window);
    expect(nav).not.toHaveClass('bg-nav');
  });

  test('navbar hides on scroll-down and shows on scroll-up', () => {
    renderNav();
    const nav = screen.getByRole('navigation');

    window.scrollY = 200;
    fireEvent.scroll(window);
    expect(nav.className).toMatch(/-translate-y-full/);

    window.scrollY = 100;
    fireEvent.scroll(window);
    expect(nav.className).toMatch(/translate-y-0/);
  });
});
