import supabase from "../../core/supabase/supabase.client";

export async function signIn(email: string, password: string) {
  if (!supabase) {
    throw new Error(
      "Supabase no está configurado"
    );
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw error;
  return data;
}

export async function signUp(email: string, password: string) {
  if (!supabase) {
    throw new Error(
      "Supabase no está configurado"
    );
  }

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });
  if (error){
    console.log(error);
    throw error
  };
  return data;
}