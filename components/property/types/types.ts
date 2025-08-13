export interface IPropertyDetails {
  propertyName: string;
  propertyEmail: string;
  propertyContact: string;
  propertyCategory: {
    _id: string;
    categoryName: string;
    description: string
  };
  destinationType: {
    _id: string;
    destinationTypeName: string
    description: string;
  };
  propertyType: {
    _id: string;
    propertyTypeName: string
    description: string;

  };
  description: string
}
export interface IPropertyAddress {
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


// types/types.ts
export interface IRoomAmenities {
  roomId: string;
  amenities: {
    [key: string]: boolean;
  };
}

export interface IRoom {
  _id: string;
  roomName: string;
  roomType: string;
  totalRoom: number;
  availableRooms: number;
  floor: number;
  roomView: string;
  roomSize: number;
  roomUnit: string;
  smokingPolicy: string;
  maxOccupancy: number;
  maxNumberOfAdults: number;
  maxNumberOfChildren: number;
  numberOfBedrooms: number;
  numberOfLivingRoom: number;
  extraBed: number;
  description: string;
  image: string[];
  available: boolean;
  isDeleted: boolean;
  __v: number;
  // Nested amenities object, which is optional
  amenities?: IRoomAmenities;
}
export interface IRatePlans {
  hotelCode: string
  hotelName: string
  ratePlanCode: string
  ratePlanName: string
}
export interface PaymentMethods {
  payAtHotel?: boolean;
  bankTransfer?: boolean;
  upi?: boolean;
  gateway?: boolean;
}

export interface IBankDetails {
  accountHolder: string;
  accountNumber: string;
  ifsc: string;
  upiId: string;
}