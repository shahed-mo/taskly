const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

 export const getUser = async(accessToken:string)=>{

    const response = await fetch(`${SUPABASE_URL}/auth/v1/user`,{
        method:"GET",
        headers:{
            apikey: SUPABASE_KEY,
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json"
        }
    })


      const result = await response.json();

       if (!response.ok) {
    console.log("Status:", response.status);
    console.log("Error:", result);
    throw new Error("Failed to fetch user data");
}

      return result;
 }