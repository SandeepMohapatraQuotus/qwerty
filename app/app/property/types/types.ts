export interface IProperty {
    _id: string,
    propertyName: string;
    image: string[]
}
export interface IPropertyDetails {
    propertyName: string;
    propertyEmail: string;
    propertyContact: string;
    starRating: string;
    propertyCategory: {
        _id:string;
        categoryName:string;
        description:string
    };
    destinationType: {
        _id:string;
        destinationTypeName:string
        description:string;
    };
    propertyType: {
        _id:string;
        propertyTypeName:string
        description:string;
        
    };
    propertyRoom: string[];
    description: string;
    propertyCode:string;
}
export interface IPropertyAddress {
    propertyId: string;
    addressLine1: string;
    addressLine2?: string;
    country: string;
    state: string;
    city: string;
    landmark: string;
    location: string;
    longitude: number;
    latitude: number;
    zipCode: number;
}