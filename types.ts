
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
  fuelLevel: number; // 0-8 segments
  imageUrl: string;
  mileage?: number;
  vin?: string;
}

export interface InspectionData {
    mileage: number;
    tripMileage?: number; 
    fuelLevel: string; // e.g. "5/8"
    location: Location;
    photos: {
        vehicle: string[];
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
    isConsistent: boolean;
    photo?: string;
    note?: string;
}

export interface CollectionResult {
  merchantPhotos: string[]; // New: Mandatory photos taken by dispatcher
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
    photos: string[]; // Exterior + Damage
    parkingPhotos: string[]; // Multiple environment photos
    coordinates: string; 
    locationDescription?: string;
}

export interface Order {
  id: string;
  bookingId?: string;
  bookingModel?: string;
  additionalEquipment?: string[]; // e.g. ["Child Seat (Infant)", "ETC Card"]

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

  pickupData?: {
      scheduledTime: string;
      actualTime?: string;
      location: Location;
      startFuelLevel: number;
  };

  returnData?: {
      scheduledTime: string;
      customerReturn?: InspectionData; 
  };
  
  collectionResult?: CollectionResult; 
  deliveryResult?: DeliveryResult; 

  notes?: string;
}

export type ViewState = 'LOGIN' | 'LIST' | 'DETAIL' | 'ACTION_DELIVERY' | 'ACTION_COLLECTION';
