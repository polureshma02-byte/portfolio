import React from 'react';

interface ErrorBoundaryProps {
  children?: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public props: ErrorBoundaryProps;
  public state: ErrorBoundaryState = {
    hasError: false,
    error: null,
  };

  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.props = props;
  }

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  public componentDidCatch(error: React.ErrorInfo | Error, errorInfo?: React.ErrorInfo) {
    console.error('Uncaught error in Portfolio App:', error, errorInfo);
  }

  private handleReset = () => {
    try {
      localStorage.removeItem('reshma_portfolio_data');
    } catch (e) {
      console.error(e);
    }
    window.location.reload();
  };

  public render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F7F4EE] text-[#121316] font-serif flex flex-col items-center justify-center p-6 text-center">
          <div className="max-w-md p-8 rounded-3xl bg-white border border-[#121316]/20 shadow-xl space-y-4">
            <h2 className="text-2xl font-bold">Reshma Polu Portfolio</h2>
            <p className="text-sm opacity-80">
              An unexpected render issue occurred. Click below to restore default portfolio settings.
            </p>
            <p className="text-xs font-mono text-red-600 bg-red-50 p-3 rounded-lg border border-red-200 text-left overflow-x-auto">
              {this.state.error?.toString()}
            </p>
            <button
              onClick={this.handleReset}
              className="w-full py-3 px-6 rounded-full bg-[#121316] text-white font-bold text-xs uppercase tracking-wider hover:bg-black transition-colors"
            >
              Reset Data & Restore View
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
