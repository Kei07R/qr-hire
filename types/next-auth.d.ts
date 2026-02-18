import NextAuth from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      email: string;
      storeName: string;
    };
  }

  interface User {
    id: string;
    email: string;
    storeName: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    userId: string;
    storeName: string;
  }
}
