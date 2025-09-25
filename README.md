# BookMyRoom - Comprehensive Project Documentation

## Table of Contents
1. [Project Overview](#project-overview)
2. [Architecture & Technology Stack](#architecture--technology-stack)
3. [Project Structure](#project-structure)
4. [Core Features](#core-features)
5. [Database Schema](#database-schema)
6. [Authentication System](#authentication-system)
7. [API & Server Actions](#api--server-actions)
8. [Component Architecture](#component-architecture)
9. [Styling & UI Framework](#styling--ui-framework)
10. [State Management](#state-management)
11. [Routing & Navigation](#routing--navigation)
12. [Security & Middleware](#security--middleware)
13. [Deployment & Environment](#deployment--environment)
14. [Development Setup](#development-setup)
15. [File-by-File Documentation](#file-by-file-documentation)

## Project Overview

**BookMyRoom** is a modern, full-stack web application built for booking meeting rooms and conference spaces. It's designed as a platform where users can discover, book, and manage meeting spaces, as well as list their own rooms for others to book.

### Key Features
- **Room Discovery**: Browse available meeting rooms with detailed information
- **Instant Booking**: Book rooms with real-time availability checking
- **User Management**: Registration, login, and profile management
- **Room Management**: Add, edit, and manage your own rooms
- **Booking Management**: View and cancel your bookings
- **Date Filtering**: Filter rooms by availability dates
- **Responsive Design**: Mobile-first, modern UI with smooth animations

## Architecture & Technology Stack

### Frontend
- **Next.js 15.1.4**: React framework with App Router
- **React 19.0.0**: Latest React with modern features
- **Tailwind CSS 3.4.1**: Utility-first CSS framework
- **React Icons**: Icon library for UI elements
- **React Toastify**: Toast notifications

### Backend & Database
- **Appwrite**: Backend-as-a-Service platform
- **Node.js**: Server-side JavaScript runtime
- **Luxon**: Date/time manipulation library

## Project Structure

```
BookMyRoom/
├── app/                     # Next.js App Router
│   ├── actions/             # Server Actions (API endpoints)
│   ├── bookings/            # Bookings page
│   ├── login/               # Login page
│   ├── register/            # Registration page
│   ├── rooms/               # Room management
│   │   ├── [id]/            # Dynamic room detail page
│   │   ├── add/             # Add room page
│   │   └── my/              # My rooms page
│   ├── layout.jsx           # Root layout
│   ├── loading.jsx          # Loading component
│   └── page.jsx             # Home page
├── components/              # Reusable UI components
├── config/                  # Configuration files
├── context/                 # React Context providers
├── public/                  # Static assets
├── styles/                  # Global styles
├── middleware.js            # Next.js middleware
├── next.config.mjs          # Next.js configuration
├── tailwind.config.mjs      # Tailwind CSS configuration
└── package.json             # Dependencies and scripts
```


## Core Features

### 1. Room Management
- **Room Creation**: Users can add new rooms with details like name, description, capacity, price, and amenities
- **Room Listing**: Display all available rooms with filtering capabilities
- **Room Details**: Comprehensive room information with booking functionality
- **My Rooms**: Users can manage rooms they've created

### 2. Booking System
- **Availability Checking**: Real-time room availability verification
- **Date/Time Selection**: Flexible booking with check-in/check-out times
- **Booking Management**: View, track, and cancel bookings
- **Conflict Prevention**: Prevents double-booking of rooms

### 3. User Authentication
- **User Registration**: New user account creation
- **User Login**: Secure authentication with session management
- **Session Management**: Persistent login state with cookies
- **Protected Routes**: Middleware-based route protection

### 4. Search & Filtering
- **Date-based Filtering**: Filter rooms by availability dates
- **Real-time Results**: Dynamic room availability updates
- **Responsive Grid**: Adaptive layout for different screen sizes

## Database Schema

The application uses Appwrite's NoSQL database with the following collections:

### Authentication System

### Authentication Flow
1. **Registration**: Users create accounts via `/register` page
2. **Login**: Users authenticate via `/login` page
3. **Session Creation**: Appwrite creates and manages user sessions
4. **Cookie Storage**: Session tokens stored in HTTP-only cookies
5. **Route Protection**: Middleware checks authentication status
6. **Context Management**: React Context provides auth state to components

### Security Features
- **Session-based Authentication**: Secure session management
- **Protected Routes**: Middleware prevents unauthorized access
- **Server-side Validation**: All actions validate user authentication
- **Secure Cookie Handling**: HTTP-only cookies for session storage

## API & Server Actions

### Server Actions Architecture
The application uses Next.js 15's Server Actions for API functionality, providing:
- **Type Safety**: Full TypeScript support
- **Server-side Execution**: Secure backend logic
- **Form Integration**: Direct form-to-action binding
- **Real-time Updates**: Automatic page revalidation

### Key Server Actions

#### Room Management
- `createRoom()`: Creates new room with image upload
- `getAllRooms()`: Fetches all available rooms
- `getSingleRoom()`: Retrieves specific room details
- `getMyRooms()`: Gets rooms owned by current user
- `deleteRoom()`: Removes room (owner only)

#### Booking Management
- `bookRoom()`: Creates new room booking
- `getMyBookings()`: Fetches user's bookings
- `getRoomBookings()`: Gets bookings for specific room
- `cancelBooking()`: Cancels existing booking
- `checkRoomAvailability()`: Verifies room availability

#### User Management
- `createUser()`: Registers new user account
- `createSession()`: Authenticates user login
- `destroySession()`: Logs out user
- `checkAuth()`: Validates current authentication

#### File Management
- **Image Upload**: Room images stored in Appwrite Storage
- **File Validation**: Server-side file type and size checking
- **Secure Access**: Controlled file access through Appwrite

## Component Architecture

### Component Hierarchy
```javascript
App Layout
├── Header (Navigation & Auth)
├── Main Content (Dynamic Routes)
│ ├── Home Page
│ ├── Room Pages
│ ├── Booking Pages
│ └── Auth Pages
└── Footer
```

### Key Components

#### Layout Components
- **Header**: Navigation, branding, and user actions
- **Footer**: Site information and links
- **AuthWrapper**: Authentication context provider

#### UI Components
- **RoomCard**: Displays room information in grid
- **BookingForm**: Room booking interface
- **AvailabilityCalendar**: Date/time selection
- **DateFilter**: Room availability filtering
- **AnimatedLoader**: Loading states with animations

#### Form Components
- **Room Creation Form**: Comprehensive room setup
- **Booking Form**: Date/time and room selection
- **Authentication Forms**: Login and registration

### Component Features
- **Responsive Design**: Mobile-first approach
- **Animation System**: Smooth transitions and micro-interactions
- **Error Handling**: User-friendly error messages
- **Loading States**: Skeleton screens and spinners
- **Toast Notifications**: Success/error feedback

## Styling & UI Framework

## State Management

### React Context
The application uses React Context for global state management:

#### AuthContext
```javascript
const AuthContext = createContext({
  isAuthenticated: boolean,
  currentUser: object,
  setIsAuthenticated: function,
  setCurrentUser: function
});
```

#### State Flow
1. **Initial Load**: `checkAuth()` validates session
2. **Context Update**: Authentication state stored in context
3. **Component Access**: Components access auth state via `useAuth()`
4. **State Persistence**: Session state maintained across page loads

### Local State Management
- **Form State**: Controlled components for form inputs
- **UI State**: Local component state for interactions
- **Loading States**: Component-level loading indicators
- **Error States**: Form validation and error handling

## Routing & Navigation

### App Router Structure
Next.js 15 App Router provides file-based routing:

#### Static Routes
- `/`: Home page with room listing
- `/login`: User authentication
- `/register`: User registration
- `/bookings`: User's booking history
- `/rooms/add`: Room creation form

#### Dynamic Routes
- `/rooms/[id]`: Individual room details
- `/rooms/my`: User's owned rooms

#### Route Protection
- **Middleware**: Protects authenticated routes
- **Auth Checks**: Server-side authentication validation
- **Redirects**: Automatic redirection for unauthorized access

### Navigation Features
- **Sticky Header**: Persistent navigation
- **Mobile Menu**: Responsive mobile navigation
- **Breadcrumbs**: Clear navigation hierarchy
- **Active States**: Current page indication
- **Smooth Transitions**: Page transition animations

## Security & Middleware

### Middleware Implementation
```javascript
// middleware.js
export async function middleware(request) {
  const { isAuthenticated } = await checkAuth();
  
  if (!isAuthenticated) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/bookings', '/room/add', '/room/my']
};
```

### Security Features
- **Route Protection**: Middleware guards protected routes
- **Session Validation**: Server-side session verification
- **CSRF Protection**: Built-in Next.js CSRF protection
- **Input Validation**: Server-side form validation
- **File Upload Security**: Secure file handling

### Authentication Flow
1. **Login Request**: User submits credentials
2. **Session Creation**: Appwrite creates user session
3. **Cookie Storage**: Session token stored securely
4. **Route Access**: Middleware validates session
5. **API Calls**: Server actions use session for authentication

## Deployment & Environment

### Environment Variables
```bash
# Appwrite Configuration
NEXT_PUBLIC_APPWRITE_ENDPOINT=your_appwrite_endpoint
NEXT_PUBLIC_APPWRITE_PROJECT=your_project_id
NEXT_APPWRITE_KEY=your_admin_api_key

# Database Collections
NEXT_PUBLIC_APPWRITE_DATABASE=your_database_id
NEXT_PUBLIC_APPWRITE_COLLECTION_ROOMS=rooms_collection_id
NEXT_PUBLIC_APPWRITE_COLLECTION_BOOKINGS=bookings_collection_id

# Storage Buckets
NEXT_PUBLIC_APPWRITE_STORAGE_BUCKET_ROOMS=rooms_bucket_id
```

## Development Setup

### Prerequisites
- **Node.js**: Version 18+ recommended
- **npm/yarn**: Package manager
- **Git**: Version control
- **Appwrite Account**: Backend service setup

### Installation Steps
```bash
# Clone repository
git clone <repository-url>
cd BookMyRoom

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Appwrite credentials

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### App Router Structure

#### `app/layout.jsx` - Root Layout
**Purpose**: 
- Provides global layout structure
- Includes authentication wrapper
- Sets up background gradients and decorative elements
- Configures toast notifications

#### `app/page.jsx` - Home Page
**Purpose**: Main landing page featuring:
- Hero section with gradient text animations
- Date filtering for room availability
- Dynamic room listing with Suspense boundaries
- Features section highlighting platform benefits

#### `app/rooms/[id]/page.jsx` - Room Detail Page
**Purpose**: Individual room information and booking interface

#### `app/rooms/add/page.jsx` - Add Room Page
**Purpose**: Form for users to create new room listings

#### `app/rooms/my/page.jsx` - My Rooms Page
**Purpose**: Displays rooms owned by the current user

#### `app/bookings/page.jsx` - Bookings Page
**Purpose**: Shows user's current and past bookings

#### `app/login/page.jsx` - Login Page
**Purpose**: User authentication interface

#### `app/register/page.jsx` - Registration Page
**Purpose**: New user account creation

### Server Actions (API Layer)

#### Authentication Actions

##### `app/actions/createUser.js`
**Purpose**: Creates new user accounts via Appwrite
**Features**: Password validation, error handling, admin client usage

##### `app/actions/createSession.js`
**Purpose**: Authenticates users and creates secure sessions
**Features**: Secure cookie handling, session management, error handling

##### `app/actions/destroySession.js`
**Purpose**: Logs out users and cleans up sessions
**Features**: Session cleanup, cookie removal, error handling

##### `app/actions/checkAuth.js`
**Purpose**: Validates current user authentication status
**Features**: Session validation, user data extraction, error handling

#### Room Management Actions

##### `app/actions/createRoom.js`
**Purpose**: Creates new room listings with image uploads
**Features**: 
- Image file handling via Appwrite Storage
- User authentication validation
- Database document creation
- Page revalidation for real-time updates

##### `app/actions/getAllRooms.js`
**Purpose**: Fetches all available rooms for display
**Features**: Admin client usage, error handling, document listing

##### `app/actions/getSingleRoom.js`
**Purpose**: Retrieves specific room details by ID
**Features**: Single document fetching, error handling, null fallback

##### `app/actions/getMyRooms.js`
**Purpose**: Fetches rooms owned by the current user
**Features**: 
- Session-based authentication
- User-specific queries
- Route protection via redirects

##### `app/actions/deleteRoom.js`
**Purpose**: Deletes user-owned rooms
**Features**: 
- Ownership validation
- Multiple page revalidation
- Error handling and success responses

#### Booking Management Actions

##### `app/actions/bookRoom.js`
**Purpose**: Creates new room bookings with availability checking
**Features**: 
- DateTime combination and validation
- Conflict detection via availability checking
- Booking document creation
- Page revalidation

##### `app/actions/getMyBookings.js`
**Purpose**: Fetches current user's booking history
**Features**: 
- Session validation
- User-specific queries
- Error handling

##### `app/actions/cancelBooking.js`
**Purpose**: Cancels user's existing bookings
**Features**: 
- Authorization validation
- Ownership checking
- Document deletion
- Page revalidation

##### `app/actions/getRoomBookings.js`
**Purpose**: Retrieves all bookings for a specific room
**Features**: 
- Room-specific queries
- Admin client usage
- Empty array fallback

#### Availability & Filtering Actions

##### `app/actions/getAvailableRooms.js`
**Purpose**: Filters rooms based on date availability
**Features**: 
- Luxon date handling
- Conflict detection algorithms
- Complex filtering logic
- Error handling

##### `app/actions/checkRoomAvailability.js`
**Purpose**: Checks if a specific room is available for given dates
**Features**: 
- Real-time availability checking
- DateTime conflict detection
- Session-based authentication
- Boolean response

### Component Library

#### Core UI Components

##### `components/Header.jsx`
**Purpose**: Main navigation component with authentication state
**Features**:
- Responsive navigation menu
- Authentication-aware navigation items
- Mobile menu toggle
- Logo and branding
- User actions (login/logout)

##### `components/Footer.jsx`
**Purpose**: Site footer with links and information
**Features**:
- Social media links
- Site navigation
- Copyright information
- Responsive layout

##### `components/Heading.jsx`
**Purpose**: Reusable page heading component
**Features**:
- Consistent typography
- Customizable styling
- Responsive design

#### Room-Related Components

##### `components/RoomCard.jsx`
**Purpose**: Displays room information in grid layouts
**Features**:
- Room image with hover effects
- Price and availability badges
- Room details (location, capacity, price)
- Hover animations and transitions
- Link to room details

##### `components/MyRoomCard.jsx`
**Purpose**: Displays user-owned rooms with management options
**Features**:
- Room status indicators
- Edit and delete buttons
- Room information display
- Action button layout

##### `components/RoomDetailsWrapper.jsx`
**Purpose**: Wraps room detail components
**Features**:
- Component composition
- Props passing
- Layout management

#### Booking Components

##### `components/BookingForm.jsx`
**Purpose**: Form for booking rooms with date/time selection
**Features**:
- Date and time inputs
- Form validation
- Server action integration
- Success/error handling
- Responsive layout

##### `components/AvailabilityCalendar.jsx`
**Purpose**: Interactive calendar for room availability
**Features**:
- Month navigation
- Date selection
- Booking conflict visualization
- Responsive calendar grid
- Date range selection

##### `components/BookedRoomCard.jsx`
**Purpose**: Displays user's booked rooms
**Features**:
- Booking information display
- Date formatting
- Room details
- Action buttons (view room, cancel booking)

##### `components/CancelBookingButton.jsx`
**Purpose**: Button component for cancelling bookings
**Features**:
- Confirmation dialog
- Loading states
- Error handling
- Success feedback
- Toast notifications

#### Utility Components

##### `components/DateFilter.jsx`
**Purpose**: Date-based room filtering interface
**Features**:
- Check-in/check-out date selection
- Expandable filter interface
- URL parameter management
- Form validation
- Clear filter functionality

##### `components/AnimatedLoader.jsx`
**Purpose**: Multiple loading animation variants
**Features**:
- Multiple animation types (spinner, dots, wave, ring, shimmer, cube)
- Configurable sizes
- Text display options
- Custom styling support

##### `components/DeleteRoomButton.jsx`
**Purpose**: Button for deleting user rooms
**Features**:
- Confirmation dialog
- Loading states
- Error handling
- Success feedback

#### Wrapper Components

##### `components/AuthWrapper.jsx`
**Purpose**: Provides authentication context to the app
**Features**:
- Context provider wrapper
- Authentication state management

##### `components/SuspenseWrapper.jsx`
**Purpose**: Wraps components with Suspense boundaries
**Features**:
- Loading state management
- Error boundaries
- Component fallbacks

### Context & State Management

#### `context/authContext.js`
**Purpose**: Global authentication state management
**Features**:
- Authentication state persistence
- User data management
- Context provider pattern
- Hook-based access

### Configuration & Integration

#### `config/appwrite.js`
**Purpose**: Appwrite client configuration and management
**Features**:
- Admin client for privileged operations
- Session client for user operations
- Environment-based configuration
- Service abstraction

## Key Implementation Details

### Server Actions Pattern
The application extensively uses Next.js Server Actions for:
- **Form Handling**: Direct form submission to server functions
- **Data Mutations**: Create, update, delete operations
- **Authentication**: User login/logout and session management
- **File Operations**: Image upload and management

### Appwrite Integration
- **Client Management**: Separate admin and session clients
- **Database Operations**: CRUD operations on collections
- **Storage Management**: File upload and retrieval
- **Authentication**: User session management

### Performance Optimizations
- **Suspense Boundaries**: Loading states for async operations
- **Image Optimization**: Next.js Image component
- **Code Splitting**: Automatic route-based code splitting
- **Caching**: Appwrite's built-in caching mechanisms

## Contributing

### Development Guidelines
1. **Code Style**: Follow existing code patterns and ESLint rules
2. **Component Structure**: Use functional components with hooks
3. **Error Handling**: Implement proper error boundaries and user feedback
4. **Testing**: Test functionality across different devices and browsers
5. **Documentation**: Update documentation for new features

### Pull Request Process
1. **Feature Branch**: Create feature branch from main
2. **Development**: Implement feature with proper testing
3. **Documentation**: Update relevant documentation
4. **Review**: Submit PR for code review
5. **Merge**: Merge after approval and testing

---

**BookMyRoom** - Find Your Perfect Meeting Space 🏢✨