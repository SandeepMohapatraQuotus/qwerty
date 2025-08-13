import AxiosInstance from "@/components/axiosInstance";
export async function getPropertyByRole(level: number) {
    const axiosInstance = AxiosInstance()

    try {
        const response = await axiosInstance.get(`/pms/property/a/properties?level=${level}`)
        if (response.data.success) {
            return response.data
        } else {
            return response.data
        }
    } catch (error: any) {
        if (!error?.response?.data?.success) {
            return error.response.data
        } else {
            return {
                success: false,
                message: error?.message
            }
        }
    }
}
export async function getPropertyId(id:string) {
    const axiosInstance = AxiosInstance()
    console.log(id)
    try {
        const response = await axiosInstance.get(`/pms/property/${id}`)
        if (response.data.success) {
            return response.data
        } else {
            return response.data
        }
    } catch (error: any) {
        if (!error?.response?.data?.success) {
            return error.response.data
        } else {
            return {
                success: false,
                message: error?.message
            }
        }
    }
}
