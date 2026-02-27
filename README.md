# DevEvent 🎯

> The hub for every dev event you can't miss - Hackathons, Meetups, and Conferences, All in One Place

git init, featuring dynamic event listings, detailed event pages, booking functionality, and an immersive UI with animated light rays.

![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19.2.3-blue?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat-square&logo=typescript)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-green?style=flat-square&logo=mongodb)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.x-38bdf8?style=flat-square&logo=tailwind-css)

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Routes](#-api-routes)
- [Database Models](#-database-models)
- [Usage Examples](#-usage-examples)
- [Deployment](#-deployment)
- [Contributing](#-contributing)

## ✨ Features

- **Event Discovery**: Browse featured developer events with beautiful card layouts
- **Dynamic Event Pages**: Detailed event pages with comprehensive information
- **Event Booking**: Book your spot for events with real-time availability tracking
- **Similar Events**: Discover related events based on tags and categories
- **Responsive Design**: Fully responsive UI that works on all devices
- **Animated UI**: Immersive light ray animations that follow mouse movement
- **Server-Side Rendering**: Fast page loads with Next.js App Router
- **API Routes**: RESTful API endpoints for event management
- **Database Integration**: MongoDB with Mongoose for data persistence
- **Type Safety**: Full TypeScript support for better developer experience
- **Caching**: Built-in caching for improved performance

## 🛠 Tech Stack

### Frontend
- **[Next.js 16.1.6](https://nextjs.org/)** - React framework with App Router
- **[React 19.2.3](https://react.dev/)** - UI library
- **[TypeScript 5.x](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Tailwind CSS 4.x](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Lucide React](https://lucide.dev/)** - Icon library
- **[OGL](https://github.com/oframe/ogl)** - WebGL library for animations

### Backend
- **[MongoDB](https://www.mongodb.com/)** - NoSQL database
- **[Mongoose 9.2.2](https://mongoosejs.com/)** - MongoDB object modeling
- **[Next.js API Routes](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)** - Serverless API endpoints

### UI Components & Styling
- **[Radix UI](https://www.radix-ui.com/)** - Unstyled, accessible components
- **[Class Variance Authority](https://cva.style/)** - Component variant management
- **[clsx](https://github.com/lukeed/clsx)** - Conditional className utility
- **[tailwind-merge](https://github.com/dcastil/tailwind-merge)** - Merge Tailwind classes

### Development Tools
- **[ESLint](https://eslint.org/)** - Code linting
- **[Babel React Compiler](https://react.dev/learn/react-compiler)** - React optimization
- **[Shadcn](https://ui.shadcn.com/)** - Component library

### Additional Services
- **[Cloudinary](https://cloudinary.com/)** - Image hosting and optimization

## 📁 Project Structure

```
dev_event/
├── app/                          # Next.js App Router
│   ├── api/                      # API routes
│   │   └── events/
│   │       ├── route.ts          # GET all events
│   │       └── [slug]/
│   │           └── route.ts      # GET event by slug
│   ├── events/
│   │   └── [slug]/
│   │       └── page.tsx          # Dynamic event detail page
│   ├── layout.tsx                # Root layout with navbar & animations
│   ├── page.tsx                  # Home page with featured events
│   └── globals.css               # Global styles
├── components/                   # React components
│   ├── BookEvent.tsx             # Event booking form
│   ├── EventCard.tsx             # Event card component
│   ├── EventDetails.tsx          # Event detail view
│   ├── ExploreBtn.tsx            # Explore button with scroll
│   ├── LightRays.tsx             # Animated light rays background
│   └── Navbar.tsx                # Navigation bar
├── database/                     # Database models
│   ├── booking.model.ts          # Booking schema
│   ├── event.model.ts            # Event schema
│   └── index.ts                  # Database exports
├── lib/                          # Utility functions
│   ├── actions/
│   │   ├── booking.action.ts    # Booking server actions
│   │   └── event.action.ts      # Event server actions
│   ├── Constants.ts              # App constants
│   ├── mongodb.ts                # MongoDB connection
│   └── utils.ts                  # Utility functions
├── public/                       # Static assets
│   ├── icons/                    # SVG icons
│   └── images/                   # Event images
├── components.json               # Shadcn configuration
├── next.config.ts                # Next.js configuration
├── tailwind.config.ts            # Tailwind configuration
├── tsconfig.json                 # TypeScript configuration
└── package.json                  # Dependencies
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** 20.x or higher
- **npm**, **yarn**, **pnpm**, or **bun**
- **MongoDB** database (local or cloud instance)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/dev_event.git
   cd dev_event
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   # or
   bun install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   # MongoDB Connection
   MONGODB_URI=mongodb://localhost:27017/dev_event
   # or for MongoDB Atlas:
   # MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dev_event

   # Base URL (for API calls)
   NEXT_PUBLIC_BASE_URL=http://localhost:3000

   # Cloudinary (optional, for image uploads)
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

### Building for Production

```bash
npm run build
npm start
```

## 🔐 Environment Variables

| Variable | Description | Required | Example |
|----------|-------------|----------|---------|
| `MONGODB_URI` | MongoDB connection string | Yes | `mongodb://localhost:27017/dev_event` |
| `NEXT_PUBLIC_BASE_URL` | Base URL for API calls | Yes | `http://localhost:3000` |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name | No | `your_cloud_name` |
| `CLOUDINARY_API_KEY` | Cloudinary API key | No | `your_api_key` |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret | No | `your_api_secret` |

## 🔌 API Routes

### Events

#### GET `/api/events`
Fetch all events from the database.

**Response:**
```json
{
  "events": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "React Summit 2026",
      "slug": "react-summit-2026",
      "description": "The biggest React conference of the year",
      "overview": "Join us for three days of React talks...",
      "image": "/images/event1.png",
      "location": "San Francisco, CA",
      "date": "March 15-17, 2026",
      "time": "9:00 AM - 6:00 PM",
      "mode": "Hybrid",
      "audience": "Developers, Tech Enthusiasts",
      "agenda": ["Keynote", "Workshops", "Networking"],
      "organizer": "React Community",
      "tags": ["react", "javascript", "frontend"]
    }
  ]
}
```

#### GET `/api/events/[slug]`
Fetch a single event by its slug.

**Parameters:**
- `slug` (string) - Event slug

**Response:**
```json
{
  "event": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "React Summit 2026",
    "slug": "react-summit-2026",
    // ... other event fields
  }
}
```

## 🗄 Database Models

### Event Model

```typescript
interface IEvent {
  title: string;           // Event title
  slug: string;            // URL-friendly identifier
  description: string;     // Short description
  overview: string;        // Detailed overview
  image: string;           // Event banner image URL
  venue: string;           // Venue name
  location: string;        // Location address
  date: string;            // Event date
  time: string;            // Event time
  mode: string;            // Online/Offline/Hybrid
  audience: string;        // Target audience
  agenda: string[];        // Event agenda items
  organizer: string;       // Organizer information
  tags: string[];          // Event tags/categories
  createdAt: Date;         // Creation timestamp
  updatedAt: Date;         // Last update timestamp
}
```

### Booking Model

```typescript
interface IBooking {
  eventId: ObjectId;       // Reference to Event
  name: string;            // Attendee name
  email: string;           // Attendee email
  phone: string;           // Attendee phone
  createdAt: Date;         // Booking timestamp
}
```

## 💡 Usage Examples

### Adding a New Event

Events can be added directly to MongoDB or through the API. Here's an example document:

```javascript
{
  "title": "Next.js Conf 2026",
  "slug": "nextjs-conf-2026",
  "description": "The official Next.js conference",
  "overview": "Join the Next.js team and community for a day of talks, workshops, and networking.",
  "image": "/images/nextjs-conf.png",
  "venue": "Vercel HQ",
  "location": "San Francisco, CA",
  "date": "October 25, 2026",
  "time": "9:00 AM - 5:00 PM PST",
  "mode": "Hybrid",
  "audience": "Web Developers, Full-Stack Engineers",
  "agenda": [
    "Opening Keynote",
    "App Router Deep Dive",
    "Server Components Workshop",
    "Networking Lunch",
    "Performance Optimization",
    "Closing Remarks"
  ],
  "organizer": "Vercel",
  "tags": ["nextjs", "react", "web-development", "javascript"]
}
```

### Fetching Events in a Component

```typescript
// Server Component
const Page = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/events/`);
  const { events } = await res.json();
  
  return (
    <div>
      {events.map((event) => (
        <EventCard key={event._id} {...event} />
      ))}
    </div>
  );
};
```

### Booking an Event

```typescript
// In BookEvent component
const handleSubmit = async (formData: FormData) => {
  const booking = {
    eventId: eventId,
    name: formData.get('name'),
    email: formData.get('email'),
    phone: formData.get('phone')
  };
  
  // Submit booking to API
  await createBooking(booking);
};
```

## 🎨 Customization

### Styling

The project uses Tailwind CSS with custom configurations. Modify [`globals.css`](app/globals.css) for global styles:

```css
/* Custom color scheme */
:root {
  --primary: #5dfeca;
  --background: #000000;
  --foreground: #ffffff;
}
```

### Light Rays Animation

Customize the animated background in [`layout.tsx`](app/layout.tsx):

```tsx
<LightRays
  raysOrigin="top-center-offset"
  raysColor="#5dfeca"        // Change color
  raysSpeed={0.5}            // Adjust speed
  lightSpread={0.9}          // Adjust spread
  rayLength={3}              // Adjust length
  followMouse={true}         // Enable mouse tracking
  mouseInfluence={0.02}      // Mouse influence strength
/>
```

## 🚢 Deployment

### Deploy on Vercel

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import your repository on Vercel
3. Configure environment variables
4. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/dev_event)

### Deploy on Other Platforms

The app can be deployed on any platform that supports Next.js:

- **Netlify**: Use the Next.js plugin
- **AWS Amplify**: Configure build settings
- **Railway**: Connect your GitHub repository
- **DigitalOcean App Platform**: Deploy from GitHub

Make sure to set all required environment variables on your deployment platform.

## 📝 Scripts

```bash
# Development
npm run dev          # Start development server

# Production
npm run build        # Build for production
npm start            # Start production server

# Code Quality
npm run lint         # Run ESLint
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React Framework
- [Vercel](https://vercel.com/) - Deployment platform
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Shadcn UI](https://ui.shadcn.com/) - Component library
- [MongoDB](https://www.mongodb.com/) - Database
- [Lucide](https://lucide.dev/) - Icon library

## 📧 Contact

For questions or support, please open an issue on GitHub.

---

**Built with ❤️ using Next.js 16 and React 19**
