# TourHouse - Vehicle Rental Marketplace for Sri Lanka

A mobile application that connects tourists visiting Sri Lanka with local vehicle owners who wish to list their vehicles for rent. Built with React Native using Expo.

## 📱 About the App

TourHouse is a vehicle rental marketplace designed specifically for tourists visiting Sri Lanka. The platform allows:

- **Tourists (Renters)** - Browse and find vehicles for hire while visiting Sri Lanka
- **Vehicle Owners (Listers)** - List their vehicles for rent on the platform

**Important Note:** This app does NOT process payments. It serves as a connection platform where tourists can browse vehicles and contact owners directly to arrange pickup, payment, and other details.

## 🚗 Vehicle Categories

The app supports various vehicle types:
- Cars, Vans, SUVs, Jeeps
- Bikes, Scooters
- Bicycles
- Three-wheelers (Tuk-Tuks)

Each vehicle can be listed with or without a driver option.

## ✨ Features

### For Tourists
- **Browse Vehicles** - View available vehicles with images, pricing, and ratings
- **Advanced Search & Filtering** - Filter by vehicle type, price range, location, and driver availability
- **Vehicle Details** - View comprehensive information about each vehicle
- **Owner Contact** - Access owner contact details (phone, WhatsApp) to arrange rental
- **Location Information** - View pickup location and get directions

### For Vehicle Owners
- **List Vehicles** - Simple form to add vehicle listings
- **Upload Photos** - Add multiple images of the vehicle
- **Set Pricing** - Define daily rental rates
- **Driver Options** - Specify if vehicle comes with driver or self-drive

## 🎨 Design Decisions

### Color Palette
- **Primary Color (#FF6B35)** - Orange representing energy, adventure, and tropical warmth
- **Background (#F9FAFB)** - Light gray for comfortable viewing
- **Accent Colors** - Green for success, blue for information

### UX Philosophy
- **Simplicity First** - Minimal steps to accomplish tasks
- **Mobile-First** - Designed specifically for mobile screens
- **Trust Building** - Clear information, ratings, and owner details

## 📂 Project Structure

```
TourHouse/
├── app/                        # App screens and navigation
│   ├── (tabs)/                # Bottom tab screens
│   │   ├── index.tsx          # Home screen
│   │   ├── explore.tsx        # Explore/search results
│   │   ├── post-vehicle.tsx   # List vehicle form
│   │   └── profile.tsx        # User profile
│   ├── onboarding.tsx         # Onboarding flow
│   ├── search.tsx             # Advanced search/filter
│   ├── vehicle-details.tsx    # Vehicle details
│   └── owner-contact.tsx      # Owner contact info
├── components/                 # Reusable components
│   ├── ui/                    # UI components
│   └── vehicle-card.tsx       # Vehicle card
├── data/                      # Mock data and types
│   └── mockData.ts           # Mock data & API
└── assets/images/            # Images
```

## 🛠 Tech Stack

- **React Native** - Cross-platform mobile development
- **Expo** - Development platform
- **Expo Router** - File-based routing
- **TypeScript** - Type-safe code

## 🚀 Getting Started

### Installation

1. **Install dependencies:**
   ```bash
   cd TourHouse
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Run on your device:**
   - Scan the QR code with Expo Go app
   
   Or run on emulator:
   ```bash
   npm run android   # Android
   npm run ios       # iOS
   ```

## 📱 Navigation Flow

```
Onboarding (First Launch)
    ↓
Home Screen (Tab Navigator)
    ├── Home Tab → Vehicle Listings → Vehicle Details → Owner Contact
    ├── Explore Tab → Search Results → Vehicle Details → Owner Contact
    ├── Post Vehicle Tab → Vehicle Listing Form
    └── Profile Tab → User Settings & History
```

## 📱 Screen Overview

1. **Onboarding** - Welcome flow with 3 intro screens
2. **Home** - Vehicle listings with filters and search
3. **Search & Filter** - Advanced filtering options
4. **Explore** - Filtered search results
5. **Vehicle Details** - Complete vehicle information with gallery
6. **Owner Contact** - Owner details, contact buttons, location
7. **Post Vehicle** - Form to list a new vehicle
8. **Profile** - User profile and settings

## 🔄 Mock Backend

The app uses mock data with simulated API delays:

- `fetchVehicles(filters)` - Get vehicle list
- `fetchVehicleById(id)` - Get vehicle details
- `fetchOwnerById(id)` - Get owner information

All functions include 300-500ms delays to simulate network requests.

## 📝 Implementation Notes

### Current Implementation
✅ All UI screens designed and implemented  
✅ Navigation between screens  
✅ Mock data for 6 sample vehicles  
✅ Filter and search functionality (UI + logic)  
✅ Responsive design for various screen sizes  
✅ Loading states and error handling  

### Mock/Placeholder Features
🔲 Image uploads (placeholder UI only)  
🔲 Map integration (placeholder views)  
🔲 Authentication (no login required)  
🔲 Actual backend API calls  
🔲 Payment processing  
🔲 Real-time messaging  

### To Implement for Production
- Replace mock data with real API endpoints
- Add user authentication
- Implement actual image upload
- Integrate Google Maps or Mapbox
- Add push notifications
- Implement favorites functionality
- Add booking history tracking

## 🎨 Theme

### Colors
```javascript
Primary: #FF6B35 (Orange)
Background: #F9FAFB (Light Gray)
Success: #10B981 (Green)
Error: #EF4444 (Red)
```

## 📄 License

Created as part of a UI/UX screening test for Creavint. Free to use in portfolio.

---

**Built with ❤️ for Sri Lankan Tourism**
