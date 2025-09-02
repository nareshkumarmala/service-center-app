export type Screen = 'home' | 'login' | 'dashboard' | 'slot-booking' | 'inspection' | 'mobile-inspection' | 'vehicle-status' | 'feedback' | 'green-coins' | 'reports' | 'settings' | 'fleet' | 'external-link' | 'additional-work-approval' | 'quick-navigation' | 'operations-guide' | 'data-demo' | 'registration' | 'registration-success' | 'terms-conditions' | 'service-center-sop' | 'account-creation' | 'service-center-registration' | 'registration-pending' | 'privacy' | 'terms' | 'about' | 'contact';

export interface User {
  id?: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  services: string[];
  isLoggedIn: boolean;
  vehicleType?: '2-wheeler' | '4-wheeler';
  vehicleNumber?: string;
  greenCoinsUsed?: number;
  freeServiceEligible?: boolean;
  role?: 'service-center';
  permissions?: string[];
  serviceCenterId?: string;
  loginId?: string;
  password?: string;
}

export interface AdditionalWork {
  id: string;
  serviceName: string;
  description: string;
  originalPrice: number;
  discountedPrice: number;
  discountPercentage: number;
  isApproved: boolean;
  notes: string;
}

export interface Notification {
  id: string;
  message: string;
  time: string;
  read: boolean;
}

export interface ServiceCenter {
  id: string;
  name: string;
  location: string;
  contact: string;
  email: string;
  status: 'active' | 'inactive' | 'pending';
  registeredDate: string;
  vehiclesServiced: number;
  greenCoinsIssued: number;
  rating: number;
  services: string[];
  workingHours: string;
  address: string;
  gstNumber: string;
  ownerName: string;
  ownerPhone: string;
}

export interface VehicleFleet {
  id: string;
  vehicleNumber: string;
  vehicleType: '2-wheeler' | '4-wheeler';
  ownerName: string;
  ownerPhone: string;
  registrationDate: string;
  lastServiceDate: string;
  totalKilometers: number;
  greenCoinsEarned: number;
  serviceCenterId: string;
  serviceCenterName: string;
  status: 'active' | 'inactive' | 'maintenance';
  nextServiceDue: string;
  model: string;
  year: number;
  fuelType: 'petrol' | 'diesel' | 'electric' | 'hybrid';
}

export interface ServiceCenterRegistration {
  id?: string;
  centerName: string;
  ownerName: string;
  contactPerson?: string;
  phone: string;
  alternatePhone?: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  gstNumber?: string;
  panNumber?: string;
  businessLicense?: string;
  workingHours: {
    opening: string;
    closing: string;
    workingDays: string[];
  };
  services: string[];
  capacity: {
    twoWheeler: number;
    fourWheeler: number;
  };
  bankDetails: {
    accountName: string;
    accountNumber: string;
    ifscCode: string;
    bankName: string;
  };
  documents: {
    businessLicense?: File | string;
    gstCertificate?: File | string;
    panCard?: File | string;
    addressProof?: File | string;
    ownerIdProof?: File | string;
  };
  termsAccepted: boolean;
  sopAccepted: boolean;
  status: 'draft' | 'submitted' | 'under-review' | 'approved' | 'rejected';
  submittedDate?: string;
  reviewedDate?: string;
  reviewedBy?: string;
  rejectionReason?: string;
  approvalNotes?: string;
  loginCredentials?: {
    loginId: string;
    password: string;
  };
  
  // Enhanced fields for new registration flow
  centerType?: string;
  brandsSupported?: string[];
  specialServices?: string[];
  serviceBays?: number;
  mechanics?: number;
  weeklyOff?: string;
  documentType?: string;
  documentNumber?: string;
  centerPhoto?: string;
  selectedDocument?: string;
  authMethod?: 'google' | 'mobile';
  locationPin?: {
    latitude: number;
    longitude: number;
  };
}

export interface RegistrationFormStep {
  step: number;
  title: string;
  description: string;
  completed: boolean;
}