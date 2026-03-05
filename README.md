# SDA Church Management System

A modular, modern, and secure church management system built with **Next.js 15**, **TypeScript**, **Prisma ORM**, and **SQLite**. Designed to streamline church operations across various departments with a focus on ease of use and visual excellence.

## 🚀 Features Implemented

### 1. Clerk's Office Module
- **Member Registry**: Comprehensive list of church members with status tracking (Active, Inactive, Transferred, etc.).
- **Dynamic Member Entry**: Interactive dialog-based form to add new members with real-time database persistence.
- **Search & Filter UI**: Ready-to-use interface for navigating large member databases.

### 2. Core Infrastructure
- **Role-Based Access Control (RBAC)**: Secure permission system that controls menu visibility and feature access (Admin, Clerk, Member).
- **Dynamic Dashboard**: Real-time statistics summaries fetched directly from the database.
- **Server Actions**: Secure, server-side data mutations using Next.js Server Actions with automatic cache revalidation.

### 3. Premium UI/UX
- **Modern Design**: Dark midnight theme with glassmorphic effects and high-contrast typography.
- **Responsive Layout**: Optimized for both desktop and mobile usage.
- **Micro-animations**: Smooth transitions and interactive elements for a premium feel.

## 🛠️ Technology Stack
- **Framework**: Next.js 15 (App Router)
- **Database**: SQLite (via Prisma ORM)
- **Styling**: Tailwind CSS v4
- **Components**: Radix UI
- **Icons**: Lucide React

## 🚥 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Initialize the database:
   ```bash
   npx prisma migrate dev
   ```
4. Seed the database with sample data:
   ```bash
   npx tsx prisma/seed.ts
   ```
5. Run the development server:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) to view the application.

---
**Status**: ✅ Active Development
**Last Updated**: March 2026
