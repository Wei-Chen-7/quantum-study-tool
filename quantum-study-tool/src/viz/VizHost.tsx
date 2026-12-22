import { Suspense } from 'react';
import ErrorBoundary from '../components/ErrorBoundary';
import { getViz } from './registry';

/**
 * Renders the visualization registered under `id`.
 *
 * Unknown ids degrade gracefully to a small inline notice instead of crashing
 * the page, so a typo in a content file never takes down a whole topic. The
 * registered component is loaded lazily, so we wrap it in <Suspense>, and in an
 * error boundary so a failed download doesn't take the notes down with it.
 */
export default function VizHost({ id }: { id: string }) {
  const Viz = getViz(id);

  if (!Viz) {
    return (
      <div className="viz-fallback" role="note">
        No visualization is registered for <code>{id}</code>.
      </div>
    );
  }

  return (
    <div className="viz">
      <ErrorBoundary>
        <Suspense fallback={<div className="viz-loading">Loading visualization…</div>}>
          <Viz />
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}
