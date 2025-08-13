import AxiosInstance from "@/components/axiosInstance";

export const getRoles = async () => {
    try {
        const axiosInstance = AxiosInstance()
        const response = await axiosInstance.get(`/access/get-all-roles`)
        return response.data
    } catch (error: any) {
        return error?.response.data

    }
}
export const getUsers=async(page:number,role:string)=>{
    try {
        const axiosInstance = AxiosInstance()
        const response = await axiosInstance.get(`/user?page=${page}&role=${role}`)
        return response.data
    } catch (error: any) {
        return error?.response.data

    }
}