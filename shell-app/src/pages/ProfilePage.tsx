import { lazy, Suspense } from 'react';

const ProfileCard = lazy(
    () => import('profile/ProfileCard')
);

export default function ProfilePage() {
    return (
        <Suspense fallback={<p>Loading Profile...</p>}>
            <ProfileCard />
        </Suspense>
    );
}