import AxiosInstance from "@/components/axiosInstance";
export const getBankDetailsByPropertyId = async (propertyId: string) => {
    try {
        const axiosInstance = AxiosInstance()
        const response = await axiosInstance.get(`pms/property/${propertyId}/payment-details`)
        return response.data
    } catch (error: any) {
        return error?.response.data

    }
}
export const updateBankDetails = async (propertyId: string) => {
    try {
        const axiosInstance = AxiosInstance()
        const response = await axiosInstance.patch(`pms/property/${propertyId}/payment-details`, )
        return response.data

    } catch (error: any) {
        return error?.response.data

    }
}
export const updatePaymentMethods = async (propertyId: string) => {
    try {
        const axiosInstance = AxiosInstance()
        const response = await axiosInstance.put(`pms/property/${propertyId}/payment-details`)
        return response.data

    } catch (error: any) {
        return error?.response.data

    }
}