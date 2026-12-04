
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const signUp = async(data:{
    name:string,
    email:string,
    password:string,
    jobTitle?:string
})=>{


    const response = await fetch(`${SUPABASE_URL}/auth/v1/signup`,{
        method:"POST",
        headers:{
            "Content-Type": "application/json",
            apiKey:SUPABASE_KEY
        },
        body:JSON.stringify({
            email:data.email,
            password:data.password,
            data:{
                name:data.name,
                ...(data.jobTitle&&{job_title:data.jobTitle})

            }
        })
    })
    const result = await response.json();
    if(!response.ok){
        throw new Error(result.msg || result.message || "Registration failed");
    }

    return result
}