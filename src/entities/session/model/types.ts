export interface UserSession {
    id: string;
    name: string;
    email: string;
    avatarInitials: string;
    loggedInAt: string;
}

export interface CreateSessionPayload {
    name: string;
    email: string;
}