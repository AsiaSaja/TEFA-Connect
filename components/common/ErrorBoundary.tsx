'use client';

import React, { ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by boundary:', error);
    console.error('Error info:', errorInfo);
  }

  reset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="min-h-screen flex items-center justify-center bg-surface">
            <div className="bg-white rounded-2xl p-8 text-center max-w-md shadow-lg">
              <span className="material-symbols-outlined text-6xl text-error mb-4 block">
                error_outline
              </span>
              <h1 className="text-2xl font-bold text-on-surface mb-2">
                Oops! Terjadi Kesalahan
              </h1>
              <p className="text-on-surface-variant mb-6">
                {this.state.error?.message || 'Terjadi kesalahan yang tidak terduga. Silakan coba lagi.'}
              </p>
              <div className="flex gap-3">
                <button
                  onClick={this.reset}
                  className="flex-1 bg-primary text-on-primary py-3 px-4 rounded-xl font-semibold hover:opacity-90 transition-opacity"
                >
                  Coba Lagi
                </button>
                <button
                  onClick={() => window.location.href = '/'}
                  className="flex-1 bg-outline-variant text-on-surface py-3 px-4 rounded-xl font-semibold hover:opacity-90 transition-opacity"
                >
                  Ke Beranda
                </button>
              </div>
            </div>
          </div>
        )
      );
    }

    return this.props.children;
  }
}
