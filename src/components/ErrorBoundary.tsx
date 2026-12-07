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

  componentDidCatch(error: Error) {
    console.error('Invitation UI error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-dvh flex items-center justify-center bg-[#E9DFD3] px-6 text-center text-[#2A241F]">
          <div className="max-w-sm rounded-2xl bg-[#F7ECE4] p-8 border border-[#B89B6A]/40 shadow-md">
            <h1 className="font-calligraphy text-4xl text-[#2A241F] mb-2">
              Khan&apos;s Invitation
            </h1>
            <p className="text-base text-[#5D5148] mb-5">
              Something unexpected occurred while displaying this invitation view.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-lg bg-[#2A241F] text-[#F7ECE4] text-sm font-medium tracking-wide min-h-[44px]"
            >
              Reload Invitation
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
