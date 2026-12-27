import { Component } from 'react';
import { AlertTriangle, RotateCcw, Home } from 'lucide-react';

/**
 * Global Error Boundary so a single component error never crashes the entire UI.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'अपेक्षित नसलेली तांत्रिक अडचण आली.'
    };
  }

  componentDidCatch(error, info) {
    console.error('[UI ErrorBoundary]', error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="container-shell py-20">
          <div className="card-harvest mx-auto max-w-lg p-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-700">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h1 className="mt-4 font-display text-2xl font-bold text-harvest-primary">
              तांत्रिक अडचण आली आहे
            </h1>
            <p className="mt-2 text-sm text-harvest-muted">
              {this.state.errorMessage}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={this.handleReset}
                className="btn-primary px-4 py-2.5 text-xs"
              >
                <RotateCcw className="h-4 w-4" />
                पुन्हा प्रयत्न करा
              </button>
              <a href="/" className="btn-outline px-4 py-2.5 text-xs">
                <Home className="h-4 w-4" />
                मुख्यपृष्ठावर जा
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
