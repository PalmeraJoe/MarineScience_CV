"use client";

import { Component, Suspense, type ReactNode } from "react";

interface Chart3DShellProps {
  children: ReactNode;
  fallback?: ReactNode;
}

interface Chart3DErrorBoundaryState {
  hasError: boolean;
}

class Chart3DErrorBoundary extends Component<
  { children: ReactNode; fallback?: ReactNode },
  Chart3DErrorBoundaryState
> {
  state: Chart3DErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): Chart3DErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="flex h-full items-center justify-center text-sm text-coral-400">
            Could not load the 3D view. Refresh the page.
          </div>
        )
      );
    }
    return this.props.children;
  }
}

/**
 * Wrapper for R3F Canvas — explicit size, Suspense for drei async assets,
 * and error boundary. Parent must NOT apply CSS transform (breaks WebGL).
 */
export default function Chart3DShell({
  children,
  fallback,
}: Chart3DShellProps) {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-[1.5rem]">
      <Chart3DErrorBoundary fallback={fallback}>
        <Suspense
          fallback={
            <div className="flex h-full items-center justify-center text-slate-500">
              Loading 3D scene…
            </div>
          }
        >
          {children}
        </Suspense>
      </Chart3DErrorBoundary>
    </div>
  );
}
