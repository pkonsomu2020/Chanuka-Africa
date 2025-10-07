import { vi, describe, test, expect, beforeEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import Hero from '@/components/Hero';

// ───────────────────────────────────────────────────────
// Mocks
// ───────────────────────────────────────────────────────
vi.mock('framer-motion', () => ({
  motion: {
    img: ({ animate = {}, ...props }) => (
      <img style={{ opacity: animate.opacity }} {...props} />
    ),
    h1: props => <h1 {...props} />,
    p:  props => <p  {...props} />,
    a:  props => <a  {...props} />,
    div: props => <div {...props} />,
  },
}));

vi.mock('../assets/hero1.jpg', () => ({ default: 'hero1.jpg' }));
vi.mock('../assets/hero2.jpg', () => ({ default: 'hero2.jpg' }));
vi.mock('../assets/hero3.jpg', () => ({ default: 'hero3.jpg' }));
vi.mock('../assets/hero4.jpg', () => ({ default: 'hero4.jpg' }));

// ───────────────────────────────────────────────────────
// Setup
// ───────────────────────────────────────────────────────
vi.useFakeTimers();
beforeEach(() => {
  vi.clearAllTimers();
});

// ───────────────────────────────────────────────────────
// Tests
// ───────────────────────────────────────────────────────
describe('<Hero />', () => {
  test('renders heading, body copy, and CTA link', () => {
    render(<Hero />);

    expect(
      screen.getByRole('heading', { name: /chanuka.*chukua nafasi/i })
    ).toBeInTheDocument();

    expect(
      screen.getByText(/awaken your potential/i)
    ).toBeInTheDocument();

    expect(
      screen.getByRole('link', { name: /learn how/i })
    ).toHaveAttribute('href', '#learn-more');
  });

  test('only one image visible at a time and cycles every 4 s', () => {
    render(<Hero />);
    const imgs = () => screen.getAllByRole('img', { hidden: true });

    // Initially: index = 0
    expect(imgs()[0]).toHaveStyle({ opacity: '1' });
    imgs().slice(1).forEach(img => expect(img).toHaveStyle({ opacity: '0' }));

    // Advance 4 seconds → index = 1
    act(() => {
      vi.advanceTimersByTime(4000);
    });
    expect(imgs()[1]).toHaveStyle({ opacity: '1' });
    expect(imgs()[0]).toHaveStyle({ opacity: '0' });

    // Advance another 4 seconds → index = 2
    act(() => {
      vi.advanceTimersByTime(4000);
    });
    expect(imgs()[2]).toHaveStyle({ opacity: '1' });
    expect(imgs()[1]).toHaveStyle({ opacity: '0' });
  });
});
