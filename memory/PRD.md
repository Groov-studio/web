# Healthy Diet - Landing Page & Booking System

## Problem Statement
Landing page de conversión para "Healthy Diet", marca de coaching nutricional en Valencia. Sistema de reserva de citas propio con calendario, almacenamiento en MongoDB. Orientada a captación de leads y reservas.

## Architecture
- **Frontend**: React + Tailwind CSS + Shadcn UI
- **Backend**: FastAPI + Motor (MongoDB async)
- **Database**: MongoDB

## User Personas
- Adults 25-45, active or wanting to improve health
- People who tried diets without success
- Looking for personalized accompaniment

## Core Requirements
- Landing page optimized for conversion
- Hero, benefits, process, programs, testimonials, FAQ sections
- Built-in appointment booking with calendar
- Lead capture form
- Spanish language
- Mobile responsive

## What's Been Implemented (Dec 2025)
- Full landing page with 8 sections (Navbar, Hero, Value, HowItWorks, Programs, Testimonials, FAQ, Booking, Footer)
- Custom booking system with Shadcn Calendar (Spanish locale)
- Available slots API (avoids double-booking)
- Lead and Appointment MongoDB models
- Responsive design with Outfit + Manrope fonts
- Organic/earthy color scheme (#4A5D23 primary, #D4A373 secondary)
- FAQ accordion with Shadcn
- Testimonials carousel
- Programs pricing cards (4, 8, 12 weeks)
- **Admin panel** with JWT auth, stats dashboard, appointment management (status changes, filtering, delete), leads management
- **Privacy Policy** page (RGPD/LOPDGDD compliant, Spanish legislation)
- **Terms & Conditions** page (LSSI-CE, Spanish consumer law, Valencia jurisdiction)

## API Endpoints
- `GET /api/` - Health check
- `POST /api/leads` - Create lead
- `GET /api/leads` - List leads
- `POST /api/appointments` - Book appointment
- `GET /api/appointments` - List appointments
- `GET /api/available-slots?date=YYYY-MM-DD` - Available time slots

## Backlog
### P0 (Critical)
- None remaining

### P1 (Important)
- Admin dashboard for managing appointments and leads
- Email notifications on booking (SendGrid/Resend)
- WhatsApp integration for follow-ups

### P2 (Nice to have)
- Blog/content section for SEO
- Google Analytics integration
- A/B testing for CTA variations
- Multi-language support
- Google Reviews integration

## Next Tasks
1. Admin panel for appointment/lead management
2. Email confirmation on booking
3. SEO meta tags and Open Graph
