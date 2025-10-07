/**
 * @fileoverview Tests for <OverviewSection />
 */
import { render } from '@testing-library/react';
import OverviewSection from '@/components/OverviewSection';

// ────────────────────────────────────────────────────────────────────────────────
// 1️ Mock 3rd‑party / non‑JS imports
// ────────────────────────────────────────────────────────────────────────────────

// ▸ Mock framer‑motion so animations don’t break jsdom
vi.mock('framer-motion', () => {
  const Fake = ({ children, ...rest }) => <div {...rest}>{children}</div>;
  return { motion: { div: Fake } };
});

// ▸ Stub images (handled by Jest’s moduleNameMapper, but we double‑mock here
//   for clarity; returns a simple string so <img src="string" …/> works)
vi.mock('../assets/seniors.jpg', () => ({ default: 'seniors.jpg' }));
vi.mock('../assets/youth.jpg',   () => ({ default: 'youth.jpg' }));
vi.mock('../assets/teens.jpg',   () => ({ default: 'teens.jpg' }));
vi.mock('../assets/kids.jpg',    () => ({ default: 'kids.jpg' }));

// ────────────────────────────────────────────────────────────────────────────────
// 2️ Helper
// ────────────────────────────────────────────────────────────────────────────────
const renderSection = () => render(<OverviewSection />);

// ──────────────────────────────────────────────────────────────────────────
// 3️ Test suite
// ──────────────────────────────────────────────────────────────────────────
describe('<OverviewSection />', () => {
  /* …other tests above… */

  // A. Direct query by class (robust & straightforward)
  test('arrow wrapper has rotate(270deg) inline style – class selector', () => {
    renderSection();

    const arrows = document.querySelectorAll('.arrow-gradient');
    const hasRotation = Array.from(arrows).some(el =>
      el.style.transform.includes('rotate(270deg)')
    );

    expect(hasRotation).toBe(true);
  });
});

