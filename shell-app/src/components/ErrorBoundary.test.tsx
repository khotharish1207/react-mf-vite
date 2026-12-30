
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import ErrorBoundary from './ErrorBoundary';

const BrokenComponent = () => {
    throw new Error('Component crashed');
};

describe('ErrorBoundary', () => {
    it('should render children when there is no error', () => {
        render(
            <ErrorBoundary remoteName='test'>
                <div>Remote loaded successfully</div>
            </ErrorBoundary>
        );

        expect(
            screen.getByText('Remote loaded successfully')
        ).toBeInTheDocument();
    });

    it('should render fallback UI when a child crashes', () => {
        const consoleError = vi
            .spyOn(console, 'error')
            .mockImplementation(() => { });

        render(
            <ErrorBoundary remoteName='test'>
                <BrokenComponent />
            </ErrorBoundary>
        );

        expect(
            screen.getByText(/something went wrong/i)
        ).toBeInTheDocument();

        consoleError.mockRestore();
    });
});
