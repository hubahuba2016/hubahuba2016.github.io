import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-[#080B12] px-6 text-center text-zinc-100">
          <h1 className="font-display text-2xl font-bold">Hubaka Gs</h1>
          <p className="mt-2 max-w-md text-sm text-zinc-300">
            Something interrupted the page view. Please reload to view playable builds and projects.
          </p>
          <a
            href="https://hubahuba.itch.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 rounded-lg bg-[#F2B705] px-4 py-2 text-sm font-bold text-[#080B12]"
          >
            Play on Itch.io
          </a>
        </main>
      );
    }

    return this.props.children;
  }
}
