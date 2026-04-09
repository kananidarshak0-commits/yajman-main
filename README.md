# Temple Management System - Frontend

A beautiful Next.js 14+ application for temple management with spiritual theming and granular permission control.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Backend API running on `http://localhost:4000`

### Installation

```bash
cd frontend
npm install

# Create environment file
echo "NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/v1" > .env.local

# Start development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

**Login**: `admin@temple.com` / `admin123`

## ✨ Features

### 🎨 Spiritual Temple Theme
- Orange/Saffron/Gold color palette with Om symbol (ॐ)
- Traditional patterns and smooth animations
- Responsive design

### 🔐 Authentication
- JWT-based auth with automatic token management
- Role-based access (Super Admin & User)
- Protected routes

### 📊 Dashboard
- Super Admin: Categories, forms, users, entries stats
- User: Accessible categories and personal statistics

### 🗂️ Category Management
- Full CRUD operations
- Card-based UI with form counts

## 🛠️ Tech Stack

- Next.js 14.3+ (App Router)
- TypeScript
- Tailwind CSS v4
- React Hook Form + Zod
- Axios
- react-hot-toast

## 📁 Project Structure

```
src/
├── app/                  # Pages (App Router)
├── components/           # UI components
├── context/             # AuthContext
├── lib/api/             # API services
├── types/               # TypeScript types
└── globals.css          # Temple theme
```

## 🎨 Color Palette

- Primary: `#FF6B35` (Orange/Saffron)
- Secondary: `#8B0000` (Deep Red)
- Accent: `#FFD700` (Gold)
- Background: `#FFF8DC` (Cream)
- Text: `#3E2723` (Brown)

## 📝 Available Scripts

```bash
npm run dev      # Development server
npm run build    # Production build
npm start        # Start production
npm run lint     # Run linter
```

## 🔮 Future Features

- User management UI
- Permission assignment tree
- Drag-and-drop form builder
- Dynamic form data entry
- Reports & analytics

Built with 🙏 for Temple Management
