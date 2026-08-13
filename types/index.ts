import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: "GUEST" | "USER" | "ADMIN" | "MODERATOR";
    } & DefaultSession["user"];
  }

  interface JWT {
    id?: string;
    role?: "GUEST" | "USER" | "ADMIN" | "MODERATOR";
  }

  interface User {
    role?: "GUEST" | "USER" | "ADMIN" | "MODERATOR";
  }
}

export type UserRole = "GUEST" | "USER" | "ADMIN" | "MODERATOR";

export interface UserWithProfile {
  id: string;
  email: string | null;
  name: string | null;
  image: string | null;
  role: UserRole;
  profile?: {
    id: string;
    bio: string | null;
    firstName: string | null;
    lastName: string | null;
  };
}
