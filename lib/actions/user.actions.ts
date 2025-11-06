'use server';
import { ID } from "node-appwrite";
import { createAdminClient, createSessionClient } from "../supabase";
import { cookies } from "next/headers";



export const SignUp = async () =>{
    try{
        const { account } = await createAdminClient();

  const newUser = await account.create({
    userId: ID.unique(),
    email,
    password,
    name
  });
  const session = await account.createEmailPasswordSession({
    email,
    password
  });

  (await cookies()).set("my-custom-session", session.secret, {
    path: "/",
    httpOnly: true,
    sameSite: "strict",
    secure: true,
  });

    } catch(error){
        console.error('Error: ' , error);
    }
}

export const SignIn = () =>{
    try{

    } catch(error){
        console.error('Error: ' , error);
    }
}


export async function getLoggedInUser() {
  try {
    const { account } = await createSessionClient();
    return await account.get();
  } catch (error) {
    return null;
  }
}
