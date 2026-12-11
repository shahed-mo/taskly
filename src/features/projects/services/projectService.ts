import { getValidSession } from "../../auth/utils/authStorage";
import { ApiError } from "../../auth/services/apiClient";
import {type  ProjectFormValues } from "../schema/ProjectSchema";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

export type Project = {
    id: string;
    name: string;
    description: string;
    created_by: string;
    created_at: string;
    updated_at: string;
    role: string;
};

export async function createProject (data:ProjectFormValues){

    const session = await getValidSession();

    if(!session){
         throw new Error("Your session has expired. Please log in again.");
    }
    

    const accessToken = session.access_token;

    const response = await fetch(`${SUPABASE_URL}/rest/v1/projects`,{
        method:"POST",
        headers:{
             "Content-Type": "application/json",
             apikey:SUPABASE_KEY,
            Authorization: `Bearer ${accessToken}`,
        },
        body:JSON.stringify(data)
    })
    if (!response.ok) {
    const errorData = await response.json().catch(()=>null);

    throw new Error(
        errorData?.message || "Failed To Add New Project, Try Again Later"
    );
}
}

// getProjects

export async function getProjects(): Promise<Project[]> {

    const session = await getValidSession();

    if (!session) {
        throw new ApiError(
            "Your session has expired. Please log in again.",
            401,
            "unauthorized"
        );
    }

    const accessToken = session.access_token;

    const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/get_projects`,{
        method:"GET",
        headers:{
            "Content-Type": "application/json",
            apikey: SUPABASE_KEY,
            Authorization: `Bearer ${accessToken}`,

        }

    })

    if (response.status === 401) {
        throw new ApiError(
            "Your session has expired. Please log in again.",
            401,
            "unauthorized"
        );
    }

    if (!response.ok) {
        const errorData = await response.json().catch(() => null);

        throw new ApiError(
            errorData?.message || "Failed To Get Projects, Try Again Later",
            response.status
        );
    }

    return response.json();

}