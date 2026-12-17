const user = {
    name: 'Harish',
    role: 'Frontend Developer',
    experience: '11+ Years',
};

export default function ProfileCard() {
    return (
        <section>
            <h2>User Profile</h2>

            <h3>{user.name}</h3>
            <p>Role: {user.role}</p>
            <p>Experience: {user.experience}</p>
        </section>
    );
}
