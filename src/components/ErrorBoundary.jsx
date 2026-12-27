import { Component } from "react";

export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error("GreenNest error:", error, info);
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="container">
        <div className="panel success">
          <h2>Something went wrong on this page</h2>
          <p className="muted small-text">
            {String(this.state.error.message || this.state.error)}
          </p>
          <div className="row center">
            <button className="btn" onClick={() => window.location.reload()}>
              Reload page
            </button>
            <a className="btn outline" href="/">
              Go to home
            </a>
          </div>
        </div>
      </div>
    );
  }
}
