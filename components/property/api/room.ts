import AxiosInstance from "@/components/axiosInstance";

export const updateRoom = async (propertyId: string,roomId:string) => {
    const axiosInstance = AxiosInstance()
    try {
        const response = await axiosInstance.patch(`pms/property/${propertyId}/room/${roomId}`)
        return response.data
    } catch (error: any) {
        return error?.response.data
    }
}
export const deleteRoom = async (propertyId: string,roomId:string) => {
    const axiosInstance = AxiosInstance()
    try {
        const response = await axiosInstance.delete(`pms/property/${propertyId}/room/${roomId}`)
        return response.data
    } catch (error: any) {
        return error?.response.data
    }
}

export const updateRoomAmenity = async (propertyId: string,roomId:string) => {
    const axiosInstance = AxiosInstance()
    try {
        const response = await axiosInstance.patch(`pms/property/${propertyId}/room/aminity/${roomId}`)
        return response.data
    } catch (error: any) {
        return error?.response.data
    }
}
