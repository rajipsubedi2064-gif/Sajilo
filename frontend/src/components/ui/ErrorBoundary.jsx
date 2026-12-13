import { Component } from "react";
import Button from "./Button";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Uncaught application error:", error, errorInfo);
  }

  handleReload = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = "/";
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-cream-50 px-6 text-center text-slate-900">
          <h1 className="text-2xl font-bold tracking-tight">
            Something went wrong
          </h1>
          <p className="mt-2 max-w-md text-sm text-slate-600">
            An unexpected error occurred while rendering this page. Please try
            returning home.
          </p>
          <Button type="button" className="mt-6" onClick={this.handleReload}>
            Go back home
          </Button>
        </div>
      );
    }

    return this.props.children;
  }
}
