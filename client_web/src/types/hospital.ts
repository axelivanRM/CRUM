export interface Hospital {
  id: number;
  name: string;
  contactPhone: string;
  location: {
    latitude: number;
    longitude: number;
  };
}
