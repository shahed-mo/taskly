
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const login = async(data:{
    email: string,
    password:string
})=>{
    

    const response = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`,{
        method:"POST",
        headers:{
            "Content-Type": "application/json",
              apiKey: SUPABASE_KEY

        },
        body: JSON.stringify({
            email: data.email,
            password: data.password
        })

    })

    const result = await response.json();

    if(!response.ok){
        throw new Error("Invalid email or password.");
    }

    return result;

}