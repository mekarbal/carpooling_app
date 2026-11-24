export interface Vehicle {
  brand?: string;
  model?: string;
  color?: string;
  plateNumber?: string;
}

export interface PublicUser {
  _id: string;
  name: string;
  email?: string;
  phone?: string;
  profilePhoto?: string;
  vehicle?: Vehicle;
  averageRating?: number;
  reviewCount?: number;
}
