export interface Hospital {
  id: number;
  name: string;
  contactPhone: string;
  address: string;
  location: {
    latitude: number;
    longitude: number;
  };
}
