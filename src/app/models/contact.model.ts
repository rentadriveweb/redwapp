export interface ContactRequest {
  name: string;
  email: string;
  phone: string;
  message: string;
  vehicleOfInterest?: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
  referenceId: string;
}
