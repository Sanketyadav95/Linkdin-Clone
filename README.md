# LinkedIn Clone

A complete React-based clone of LinkedIn that replicates the core user interface and functionality across all major pages.

## Features

### 🏠 **Home Page (Feed)**
- **Responsive Header**: Navigation bar with LinkedIn-style logo, search, and navigation items
- **User Sidebar**: Profile card with user information, stats, and recent items  
- **Main Feed**: Post creation input box and scrollable feed of posts
- **News Widget**: Right sidebar with trending news and connection suggestions
- **Interactive Posts**: Like, comment, share functionality with real-time updates

### 🤝 **My Network Page**
- **Connection Management**: View and manage your professional connections
- **People You May Know**: Discover new connections with mutual connection counts
- **Network Statistics**: Track connections, contacts, and followers
- **Recent Connections**: See your latest professional connections

### 💼 **Jobs Page**
- **Job Search**: Advanced search functionality with location and keyword filters
- **Job Listings**: Detailed job postings with company information
- **Filter Options**: Filter by job type, experience level, and more
- **Easy Apply**: Quick application process for job opportunities
- **Save Jobs**: Bookmark interesting positions for later

### 💬 **Messaging Page**
- **Real-time Chat Interface**: Professional messaging system
- **Conversation List**: Manage multiple conversations with contacts
- **Online Status**: See who's currently active
- **Message Search**: Find specific conversations quickly
- **File Attachments**: Share documents and files

### 🔔 **Notifications Page**
- **Activity Feed**: See all your professional activity notifications
- **Filter by Type**: Sort notifications by connections, likes, comments, etc.
- **Mark as Read**: Manage your notification status
- **Real-time Updates**: Get instant updates on professional activity

### 👤 **Profile Page**
- **Professional Profile**: Complete profile with banner, photo, and details
- **Experience Section**: Detailed work history and achievements
- **Education**: Academic background and qualifications
- **Skills**: Professional skills and endorsements
- **Activity Feed**: Your recent posts and professional activity
- **Connection Suggestions**: People you may know

### 🔧 **Additional Features**
- **Responsive Design**: Mobile-friendly layout that adapts to different screen sizes
- **React Router**: Full navigation between all pages
- **Error Handling**: 404 page and graceful error handling
- **Loading States**: Professional loading spinners and states
- **Accessibility**: ARIA labels and keyboard navigation support

## Components

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Technologies Used

- React 18
- CSS3 with Flexbox and Grid
- Font Awesome icons
- Google Fonts (Inter)
- Responsive design principles

## Screenshots

The application replicates LinkedIn's feed page with:
- Professional color scheme (#0a66c2 primary blue)
- Card-based layout design
- Interactive elements and hover effects
- Mobile-responsive design

## Project Structure

```
src/
├── components/
│   ├── Header/              # Navigation header with routing
│   ├── Sidebar/             # User profile sidebar
│   ├── Feed/                # Main content feed
│   ├── InputBox/            # Post creation component
│   ├── Post/                # Individual post component
│   ├── Widgets/             # News and suggestions widget
│   └── LoadingSpinner/      # Loading state component
├── pages/
│   ├── Home/                # Home page (Feed view)
│   ├── MyNetwork/           # Professional networking page
│   ├── Jobs/                # Job search and listings
│   ├── Messaging/           # Professional messaging
│   ├── Notifications/       # Activity notifications
│   ├── Profile/             # User profile page
│   └── NotFound/            # 404 error page
├── App.js                   # Main app with routing
├── App.css                  # Global app styles
├── index.js                 # Application entry point
└── index.css                # Global CSS reset and styles
```

## Technology Stack

- **Frontend Framework**: React 18
- **Routing**: React Router DOM
- **Styling**: CSS3 with Flexbox and Grid
- **Icons**: Font Awesome
- **Fonts**: Google Fonts (Inter)
- **Build Tool**: Create React App
- **Package Manager**: NPM

## Completed Features

✅ **Full Multi-Page Application**  
✅ **React Router Integration**  
✅ **Responsive Design**  
✅ **Professional UI/UX**  
✅ **Error Handling & 404 Page**  
✅ **Loading States**  
✅ **Accessibility Features**  
✅ **Cross-Browser Compatibility**  
✅ **Mobile-First Design**  
✅ **Production Build Ready**

## Future Enhancements

- User authentication and login system
- Real-time messaging with WebSockets  
- Backend integration with REST APIs
- Database integration for data persistence
- Push notifications
- Advanced search functionality
- File upload and sharing
- Video calling integration
- Advanced profile customization
- Company pages and job posting