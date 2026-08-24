import type { MouseEvent, ReactNode } from 'react';

import { hashFor, pathFromHash } from '../examples/routes';

type InPageLinkProps = {
  /** Element id to scroll to (must exist on the current page). */
  sectionId: string;
  children: ReactNode;
  className?: string;
};

function scrollToSection(sectionId: string): void {
  const target = document.getElementById(sectionId);
  if (!target) {
    return;
  }
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  if (typeof target.focus === 'function') {
    const focusable = target.matches(
      'a, button, input, select, textarea, [tabindex]',
    )
      ? target
      : null;
    focusable?.focus({ preventScroll: true });
  }
}

/**
 * In-page anchor that keeps the current hash route and uses
 * `#/path?section=id` so it does not collide with SPA routing.
 */
export function InPageLink({
  sectionId,
  children,
  className,
}: InPageLinkProps) {
  const path = pathFromHash(window.location.hash);
  const href = hashFor(path, sectionId);

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    // Allow modified clicks (new tab) to keep the deep-link href.
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.altKey ||
      event.ctrlKey ||
      event.shiftKey
    ) {
      return;
    }
    event.preventDefault();
    const nextHash = hashFor(path, sectionId).slice(1);
    if (window.location.hash.slice(1) !== nextHash) {
      window.location.hash = nextHash;
    } else {
      scrollToSection(sectionId);
    }
  };

  return (
    <a className={className} href={href} onClick={onClick}>
      {children}
    </a>
  );
}

export { scrollToSection };
