export interface User {
  id: string;
  email: string;
  role: 'USER' | 'ELDER' | 'VERIFIER' | 'ADMIN' | 'SUPER_ADMIN';
  phone?: string;
  country?: string;
  state?: string;
  city?: string;
  preferredLanguage: string;
  verificationStatus: 'UNVERIFIED' | 'PENDING' | 'VERIFIED' | 'REJECTED';
  isEmailVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Profile {
  id: string;
  uain: string;
  userId: string;
  fullName: string;
  clan?: string;
  village?: string;
  kingdom?: string;
  fatherName?: string;
  grandfatherName?: string;
  greatgrandfatherName?: string;
  dateOfBirth?: string;
  placeOfBirth?: string;
  countryOfResidence?: string;
  stateOfResidence?: string;
  cityOfResidence?: string;
  education?: string;
  occupation?: string;
  maritalStatus?: string;
  profilePhotoUrl?: string;
  privacyContactInfo: 'PUBLIC' | 'FAMILY_ONLY' | 'PRIVATE';
  privacyLocation: 'PUBLIC' | 'FAMILY_ONLY' | 'PRIVATE';
  verificationStatus: 'UNVERIFIED' | 'PENDING' | 'VERIFIED' | 'REJECTED';
  createdAt: string;
  updatedAt: string;
}