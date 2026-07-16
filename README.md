# BrandGenie

BrandGenie is an AI-powered branding dashboard that helps users create a brand identity from a short business prompt. Users can generate brand basics, save projects, edit or regenerate copy, and create AI logo concepts for Pro projects.

This project is built as a portfolio MVP: the main product workflow is functional, while some production hardening and future features are intentionally left for later.

## Features

- Email/password authentication with Supabase Auth
- User profiles and project storage with Supabase
- Dashboard with saved brand projects
- AI-generated brand name, slogan, and description
- Editable brand information form
- Field-by-field AI regeneration for brand copy
- Pro-gated logo editor
- AI logo generation using OpenAI image generation
- Logo upload, preview, download, and deletion through Supabase Storage
- Stripe Checkout subscription flow and webhook handling
- Route protection for authenticated, project-owned, and Pro-only pages
- Toast notifications and loading states for key workflows

## Tech Stack

- Next.js 15 App Router
- React 18
- TypeScript
- Tailwind CSS 4
- shadcn/Radix UI primitives
- Zustand for client state
- Supabase Auth, Database, and Storage
- OpenAI API for text and image generation
- Stripe for subscription checkout and billing state
- Sonner for toast notifications
- Lucide React icons

## Project Structure

```text
app/
  (auth)/                 Login and register pages
  api/                    Auth, AI, database, and billing route handlers
  dashboard/              Project dashboard and project detail pages
  new/                    Brand creation flow
  pricing/                Pricing and upgrade page
  subscription/           Subscription status page

components/
  forms/                  Login, register, brand, and info forms
  ui/                     Reusable shadcn-style UI primitives
  dialogs/                Confirmation and coming-soon dialogs
  loading-screen.tsx      Full-screen loading overlay
  logo-editor.tsx         Logo generation and management UI
  navbar.tsx              Dashboard navigation
  sidebar.tsx             Project section navigation

lib/
  openai.ts               OpenAI client
  stripe.ts               Stripe client
  supabase.ts             Supabase client
  downloadImage.ts        Supabase Storage download helper

store/
  useGlobalStore.tsx      Zustand global store
```

## User Workflow

1. A user registers or logs in.
2. The app syncs the current Supabase profile into the client store.
3. The user creates a new brand from industry, audience, description, and creativity settings.
4. OpenAI generates a brand name, slogan, and description.
5. The generated brand is saved as a Supabase project.
6. The user can edit saved brand information or regenerate individual fields.
7. Pro users can open the logo editor, generate a logo, save it to Supabase Storage, download it, or delete it.
8. Stripe Checkout handles subscription upgrades, and the webhook updates the user's Pro status.

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

Run the TypeScript check:

```bash
node_modules\.bin\tsc.cmd --noEmit
```

On macOS/Linux, use:

```bash
npx tsc --noEmit
```

## Environment Variables

Create a `.env` file with:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=

OPENAI_API_KEY=

NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_SIGNING_SECRET=

NEXT_PUBLIC_URL=http://localhost:3000
```

## Supabase Setup

The app expects these main resources:

- `profiles` table with user profile and billing fields
- `projects` table with brand project data
- `images` storage bucket for generated logos

Expected project fields include:

```text
id
userId
name
description
slogan
logo
```

Expected profile fields include:

```text
id
name
email
isPro
subscriptionId
customerId
```

For local/demo use, the `images` bucket needs policies that allow the app to upload and remove logo files. The current logo path format is:

```text
{projectId}/logo/{timestamp}.png
```

## Stripe Webhook

For local Stripe webhook testing, run:

```bash
npm run stripe
```

The script forwards Stripe events to:

```text
http://localhost:3000/api/stripe
```

The webhook updates `profiles.isPro`, `profiles.subscriptionId`, and `profiles.customerId` after checkout and subscription changes.

## Available Scripts

```bash
npm run dev      # Start the Next.js dev server with Turbopack
npm run build    # Create a production build
npm run start    # Start the production server
npm run lint     # Run Next lint
npm run stripe   # Listen for Stripe webhooks locally
```

## Current MVP Notes

The main portfolio workflow is complete enough to demonstrate:

- account creation
- project generation
- project editing
- AI regeneration
- Pro-gated logo generation
- subscription flow structure

Known unfinished or demo-stage areas:

- Google login is intentionally unavailable
- Post Generator is a future feature
- Storage policies are currently configured for local/demo convenience
- Production API rate limiting and abuse protection are not yet implemented

## Portfolio Summary

BrandGenie demonstrates a full-stack AI product workflow with authentication, protected dashboards, database-backed user projects, OpenAI generation, file storage, and subscription billing. It is intended to show practical SaaS-style product architecture in a compact MVP.
