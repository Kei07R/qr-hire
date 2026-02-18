import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { connectDB } from "./mongodb";
import Vendor from "@/models/Vendor";
import bcrypt from "bcryptjs";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: {
          label: "Email",
          type: "text",
          placeholder: "example@gmail.com",
        },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        await connectDB();
        const vendor = await Vendor.findOne({ email: credentials?.email });
        if (!vendor) {
          return null;
        }
        if (
          await bcrypt.compare(credentials?.password || "", vendor.password)
        ) {
          return {
            id: vendor._id.toString(),
            email: vendor.email,
            storeName: vendor.storeName,
          };
        }
        return null;
      },
    }),
  ],

  session: {
    strategy: "jwt",
  },

  pages: {
    signIn: "/login",
  },

  callbacks: {
    jwt: async ({ token, user }) => {
      if (user) {
        token.userId = user.id;
        token.storeName = user.storeName;
      }
      return token;
    },
    session: async ({ session, token }) => {
      if (session.user) {
        session.user.id = token.userId as string;
        session.user.storeName = token.storeName as string;
      }
      return session;
    },
  },
};
