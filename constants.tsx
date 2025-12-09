
import React from 'react';
import { Order, TaskStatus, TaskType } from './types';

// Mock Data
export const MOCK_ORDERS: Order[] = [
  // DELIVERY TASK
  {
    id: 'TSK-2025-001',
    bookingId: 'BKG-8829102',
    bookingModel: 'Compact (Toyota Aqua or similar)',
    isSelfService: true,
    selfServiceLocations: [],
    customerName: 'Zhang San',
    customerPhone: '+86 138 0013 8000',
    type: TaskType.DELIVERY,
    status: TaskStatus.PENDING,
    vehicleAssignmentStatus: 'TASK_GENERATED',
    dispatcher: { name: 'Liu Bei', id: 'D001' },
    vehicle: {
      id: 'V001',
      model: 'Toyota Aqua',
      licensePlate: '京A-0001',
      color: 'White',
      fuelLevel: 98,
      imageUrl: 'https://picsum.photos/200/150?random=1'
    },
    location: {
      address: 'Japan Hotel Parking, B2',
      lat: 39.9042,
      lng: 116.4074,
      description: 'Spot B22 near elevator'
    },
    scheduledTime: '2025-06-17T10:00:00',
    pickupData: {
        scheduledTime: '2025-06-17T10:00:00',
        location: { address: 'Japan Hotel', lat: 39.9, lng: 116.4 },
        startFuelLevel: 98
    }
  },
  
  // COLLECTION TASK
  {
    id: 'TSK-2025-042',
    bookingId: 'BKG-9912345',
    bookingModel: 'Standard SUV (Honda Vezel or similar)',
    isSelfService: true,
    customerName: 'Michael Wang',
    customerPhone: '+1 415 555 1234',
    type: TaskType.COLLECTION,
    status: TaskStatus.IN_PROGRESS, 
    vehicleAssignmentStatus: 'TASK_GENERATED',
    dispatcher: { name: 'Liu Bei', id: 'D001' },
    vehicle: {
      id: 'V002',
      model: 'Honda Vezel',
      licensePlate: '京A-12355',
      color: 'Silver',
      fuelLevel: 62, 
      imageUrl: 'https://picsum.photos/200/150?random=2'
    },
    location: {
      address: 'Daxing Airport P2 Parking',
      lat: 39.5098,
      lng: 116.4105
    },
    scheduledTime: '2025-09-02T18:30:00',
    returnData: {
        scheduledTime: '2025-09-02T18:30:00',
        customerReturn: {
            mileage: 9000,
            tripMileage: 120,
            fuelLevel: '5/8',
            location: { address: 'Daxing Airport P2 Parking, Row F', lat: 39.5098, lng: 116.4105 },
            time: '2025-09-02T18:15:00',
            freeExtensionTime: '2025-09-02 19:30',
            photos: {
                vehicle: ['https://picsum.photos/200/150?random=10'],
                etc: ['https://picsum.photos/200/150?random=11'],
                lights: ['https://picsum.photos/200/150?random=12'],
                fuel: ['https://picsum.photos/200/150?random=13'],
                damage: ['https://picsum.photos/200/150?random=14'] 
            },
            notes: 'Left headlight has minor scratch.'
        }
    }
  },
  
  // Pending Delivery (Now Assigned as per requirement)
  {
    id: 'TSK-2025-099',
    bookingId: 'BKG-7721101',
    bookingModel: 'Economy (Honda Fit)',
    isSelfService: true,
    customerName: 'Sarah Connor',
    customerPhone: '+44 7700 900077',
    type: TaskType.DELIVERY,
    status: TaskStatus.PENDING,
    vehicleAssignmentStatus: 'TASK_GENERATED',
    dispatcher: { name: 'Liu Bei', id: 'D001' },
    vehicle: {
      id: 'V003',
      model: 'Honda Fit',
      licensePlate: '京B-55667',
      color: 'Blue',
      fuelLevel: 100,
      imageUrl: 'https://picsum.photos/200/150?random=3'
    },
    location: {
        address: 'Capital Airport T3',
        lat: 40.0799,
        lng: 116.6031
    },
    scheduledTime: '2025-10-28T11:00:00',
    pickupData: {
        scheduledTime: '2025-10-28T11:00:00',
        location: { address: 'Capital Airport T3', lat: 40.0, lng: 116.6 },
        startFuelLevel: 100
    }
  }
];

// Icons (unchanged)
export const Icons = {
  Search: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
  ),
  Filter: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>
  ),
  MapPin: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
  ),
  Clock: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
  ),
  ChevronLeft: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
  ),
  Phone: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
  ),
  Navigation: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"></polygon></svg>
  ),
  Camera: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>
  ),
  CheckCircle: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
  ),
  Car: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
  ),
  User: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
  ),
  Globe: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
  ),
  ThumbsUp: () => (
     <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path></svg>
  ),
  AlertCircle: () => (
     <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
  ),
  Layers: () => (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
  ),
  Wifi: () => (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"></path><path d="M1.42 9a16 16 0 0 1 21.16 0"></path><path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path><line x1="12" y1="20" x2="12.01" y2="20"></line></svg>
  ),
  CreditCard: () => (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>
  )
};
