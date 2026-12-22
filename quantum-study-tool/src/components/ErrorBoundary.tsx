import { Component, type ReactNode } from 'react';

/**
 * Shows a short message in place of its children if they fail to render, for
 * example when their code can't be downloaded (offline, or the site was updated
 * while this tab was open). Without it, one failure would blank the whole app.
 */
export default class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert">
        <p>This part of the page could not be loaded.</p>
        <button type="button" className="toggle" onClick={() => window.location.reload()}>
          Reload
        </button>
      </div>
    );
  }
}
