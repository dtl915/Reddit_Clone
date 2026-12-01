import { useAuth } from "../auth/useAuth"

export function Me() {
    const { user } = useAuth();
    if (user === null) {
        return null;
    }
    return <div>
        <title>Me</title>
        <div>{user.username}</div>
    </div>
}