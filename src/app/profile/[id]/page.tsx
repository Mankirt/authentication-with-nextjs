export default async function UserProfile({ params }: any) {
    // `params` is a promise in the App Router so we must await it before
    // accessing its properties.
    const { id } = await params;

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1>Profile</h1>
            <hr />
            <p className="text-4xl">
                Welcome to your profile page!
                <span className="text-amber-950 font-bold"> {id}</span>
            </p>
        </div>
    );
}