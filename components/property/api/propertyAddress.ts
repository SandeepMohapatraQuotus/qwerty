import AxiosInstance from "@/components/axiosInstance";
import { IPropertyAddress } from "../types/types"
export const getPropertyAddress = async (propertyId: string) => {
    try {
        const axiosInstance = AxiosInstance()
        const response = await axiosInstance.get(`pms/property/${propertyId}/address`)
        return response.data
    } catch (error: any) {
        return error?.response.data

    }
}
export const updatePropertyAddress = async (propertyId: string, newAddress: IPropertyAddress) => {
    try {
        const axiosInstance = AxiosInstance()
        const response = await axiosInstance.patch(`pms/property/${propertyId}/address`, { newAddress })
        return response.data

    } catch (error: any) {
        return error?.response.data

    }
}
export const deletePropertyAddress = async (propertyId: string) => {
    try {
        const axiosInstance = AxiosInstance()
        const response = await axiosInstance.delete(`pms/property/${propertyId}/address`)
        return response.data

    } catch (error: any) {
        return error?.response.data

    }
}