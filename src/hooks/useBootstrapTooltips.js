import { useEffect } from 'react';

export function useBootstrapTooltips(containerRef, refreshKey) {
  useEffect(() => {
    const bootstrap = window.bootstrap;
    const container = containerRef.current;

    if (!bootstrap || !container) return undefined;

    const elements = [...container.querySelectorAll('[data-bs-toggle="tooltip"]')];

    elements.forEach((element) => {
      bootstrap.Tooltip.getInstance(element)?.dispose();
      new bootstrap.Tooltip(element, {
        placement: 'top',
        html: element.hasAttribute('data-bs-html'),
        ...element._tooltipOptions,
      });
    });

    return () => {
      elements.forEach((element) => {
        bootstrap.Tooltip.getInstance(element)?.dispose();
      });
    };
  }, [containerRef, refreshKey]);
}
