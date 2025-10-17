import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: "ADMIN" | "VENDOR" | "CUSTOMER";
    } & DefaultSession["user"];
  }

  interface User {
    id: string;
    role: "ADMIN" | "VENDOR" | "CUSTOMER";
  }

  interface JWT {
    id: string;
    role: "ADMIN" | "VENDOR" | "CUSTOMER";
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: "ADMIN" | "VENDOR" | "CUSTOMER";
  }
}
