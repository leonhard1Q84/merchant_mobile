
export enum TaskType {
  DELIVERY = 'DELIVERY',   
  COLLECTION = 'COLLECTION' 
}

export enum TaskStatus {
  PENDING = 'PENDING',       
  IN_PROGRESS = 'IN_PROGRESS', 
  COMPLETED = 'COMPLETED',     
  CANCELLED = 'CANCELLED'      
}

export interface Location {
  address: string;
  poiName?: string;
  lat: number;
  lng: number;
  description?: string;
}

export interface Vehicle {
  id: string;
  model: string; 
  licensePlate: string;
  color: string;
  fuelLevel: number; // 0-100
  imageUrl: string;
  mileage?: number;
  vin?: string;
}

export interface DepositRecord {
  amount: number;
  currency: string;
  status: 'AUTHORIZED' | 'DEDUCTED' | 'REFUNDED' | 'FREE';
  history: {
    action: string;
    amount: number;
    time: string;
    operator: string;
  }[];
}

export interface TelematicsData {
    currentSpeed: number;
    engineLocked: boolean;
    lastUpdated: string;
    odometer: number;
    fuelLevel: number; // Hardware reading
    location: Location;
}

export interface InspectionData {
    mileage: number;
    tripMileage?: number; 
    fuelLevel: string; 
    location: Location;
    photos: {
        vehicle: string[]; // General vehicle photos
        etc?: string[];
        lights?: string[];
        fuel?: string[];
        damage?: string[];
    };
    notes?: string;
    time: string;
    freeExtensionTime?: string; 
}

export interface InspectionItem {
    label: string;
    isConsistent: boolean; // True = Matches Customer Photo/Condition
    photo?: string; // Photo if inconsistent
    note?: string; // Note if inconsistent
}

export interface CollectionResult {
  inspection: {
      vehicle: InspectionItem; 
      lights: InspectionItem;
      etc: InspectionItem;
      fuel: InspectionItem;
      damage: InspectionItem;
  };
  conditionNotes?: string;
  isReadyForRent: boolean;
  preparationPhotos: string[]; 
  completedAt: string;
  conditionStatus?: string; 
}

export interface DeliveryResult {
    completedAt: string;
    photos: string[];
    coordinates: string; 
    guideInstructions?: string; 
    locationDescription?: string;
}

export interface Order {
  id: string; // Task Number
  bookingId?: string; // Associated Booking Order Number
  bookingModel?: string; // e.g. "Compact SUV (Toyota Yaris or similar)"

  isSelfService: boolean; 
  selfServiceLocations?: Location[]; 
  
  customerName: string;
  customerPhone: string;
  
  type: TaskType;
  status: TaskStatus;
  
  vehicle?: Vehicle; 
  vehicleAssignmentStatus: 'UNASSIGNED' | 'ASSIGNED_NO_TASK' | 'TASK_GENERATED' | 'TASK_COMPLETED';

  location: Location; 
  scheduledTime: string; 
  createdAt?: string;

  dispatcher?: {
      name: string;
      id: string;
  };

  telematics?: TelematicsData;
  deposit?: DepositRecord;

  // Pickup Info
  pickupData?: {
      scheduledTime: string;
      actualTime?: string;
      location: Location;
      startFuelLevel: number;
  };

  // Return Info
  returnData?: {
      scheduledTime: string; // Estimated Return Time
      customerReturn?: InspectionData; 
  };
  
  collectionResult?: CollectionResult; 
  deliveryResult?: DeliveryResult; 

  notes?: string;
}

export type ViewState = 'LOGIN' | 'LIST' | 'DETAIL' | 'ACTION_DELIVERY' | 'ACTION_COLLECTION';
