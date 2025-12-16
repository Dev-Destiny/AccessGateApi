interface SignUpPayload {
    name: string;
    email: string;
    password: string;
    role: "admin" | "user";
}


interface LoginPayload {
    email: string;
    password: string;
}

interface JWTUserPayload {
    user_id: string,
    email: string,
    role: string
}



export type {SignUpPayload, LoginPayload, JWTUserPayload}