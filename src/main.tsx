import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles.css";
import "./cinematic-extras.css";

type BoundaryState = { hasError: boolean };

class AppErrorBoundary extends React.Component<React.PropsWithChildren, BoundaryState> {
  state: BoundaryState = { hasError: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("Cinematic experience failed to render:", error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="boot-recovery" role="alert">
          <div className="boot-recovery-grid" aria-hidden="true" />
          <div className="boot-recovery-copy">
            <span>31 · XII · 2026</span>
            <h1>Una noche para recordar</h1>
            <strong>2027</strong>
          </div>
          <img src={`${import.meta.env.BASE_URL}cover.webp`} alt="" />
        </main>
      );
    }
    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  </React.StrictMode>
);
