import { Component, type ErrorInfo, type ReactNode } from 'react';
import styles from './ErrorBoundary.module.css';

interface ErrorBoundaryProps {
    children: ReactNode;
    remoteName: string;
}

interface ErrorBoundaryState {
    hasError: boolean;
    error: Error | null;
}

export default class ErrorBoundary extends Component<
    ErrorBoundaryProps,
    ErrorBoundaryState
> {
    state: ErrorBoundaryState = {
        hasError: false,
        error: null,
    };

    static getDerivedStateFromError(error: Error): ErrorBoundaryState {
        return {
            hasError: true,
            error,
        };
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error(
            `[${this.props.remoteName}] Rendering failed:`,
            error,
            errorInfo
        );

        // Production: send this information to your monitoring service.
    }

    handleReload = () => {
        window.location.reload();
    };

    render() {
        if (this.state.hasError) {
            return (
                <section className={styles.errorContainer} role="alert">
                    <div className={styles.errorIcon}>!</div>

                    <h2>Something went wrong</h2>

                    <p>
                        The {this.props.remoteName} application could not be displayed.
                        You can try reloading the application.
                    </p>

                    <button onClick={this.handleReload}>
                        Reload application
                    </button>
                </section>
            );
        }

        return this.props.children;
    }
}
