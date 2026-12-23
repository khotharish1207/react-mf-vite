import { lazy, Suspense } from 'react';
import ErrorBoundary from '../components/ErrorBoundary';
import RemoteLoading from '../components/RemoteLoading';

const ProfileApp = lazy(() => import('profile/ProfileCard'));

export default function ProfilePage() {
    return (
        <ErrorBoundary remoteName="Profile">
            <Suspense fallback={<RemoteLoading remoteName="Profile" />}>
                <ProfileApp />
            </Suspense>
        </ErrorBoundary>
    );
}
