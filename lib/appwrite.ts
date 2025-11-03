// src/lib/server/appwrite.js
"use server";
import { Client, Account } from "node-appwrite";
import { cookies } from "next/headers";

function envOrThrow(name: string): string {
  const value = process.env[name as keyof NodeJS.ProcessEnv];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export async function createSessionClient() {
  const client = new Client()
    .setEndpoint(envOrThrow("NEXT_PUBLIC_APPWRITE_ENDPOINT"))
    .setProject(envOrThrow("NEXT_PUBLIC_APPWRITE_PROJECT"));

  const session = await cookies().get("my-custom-session");
  if (!session || !session.value) {
    throw new Error("No session");
  }

  client.setSession(session.value);

  return {
    get account() {
      return new Account(client);
    },
  };
}

export async function createAdminClient() {
  const client = new Client()
    .setEndpoint(envOrThrow("NEXT_PUBLIC_APPWRITE_ENDPOINT"))
    .setProject(envOrThrow("NEXT_PUBLIC_APPWRITE_PROJECT"))
    .setKey(envOrThrow("NEXT_APPWRITE_KEY"));

  return {
    get account() {
      return new Account(client);
    },
  };
}
