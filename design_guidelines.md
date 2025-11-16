# KaamChahiye.com Design Guidelines

## Design Approach
**Reference-Based**: Inspired by Uber, Swiggy, and mobile-first marketplaces - prioritizing accessibility for low-literacy users with visual-first communication.

## Core Design Principles

### Typography
- **Primary Font**: Inter or Poppins (Google Fonts)
- **Hierarchy**:
  - Headlines: text-2xl to text-4xl, font-bold
  - Body: text-lg to text-xl (larger than typical for readability)
  - Labels: text-base, font-medium
  - Minimal text overall - prioritize icons and visual cues

### Layout System
**Spacing**: Use Tailwind units of 3, 4, 6, and 8 consistently
- Component padding: p-4 to p-6
- Section spacing: py-8 to py-12
- Card gaps: gap-4 to gap-6

### Mobile-First Constraints
- Single column layouts on mobile
- Fixed bottom navigation bar (h-16) with large touch targets
- Full-width cards and buttons on mobile
- Sticky headers for context retention

## Component Library

### Navigation
**Bottom Bar** (Mobile - Primary Navigation):
- Fixed position, full width, h-16
- 3-4 large icon buttons with labels
- Active state with visual indicator
- Icons: Home, Jobs/Work, Applications, Profile

**Top Header**:
- Logo left, notifications/menu right
- Minimal, h-14
- Sticky on scroll

### Buttons
**Primary Actions** (Apply, Post Job, Hire):
- Extra large: py-4 px-8, text-lg, rounded-xl
- Icon + text combination
- Full width on mobile

**Secondary Actions**:
- py-3 px-6, text-base, rounded-lg
- Outline variant for less critical actions

**Icon Buttons**:
- Minimum 44px touch target
- Clear visual feedback states

### Cards
**Job Card**:
- rounded-2xl, p-6
- Large title (text-xl font-bold)
- Icon badges for category/location
- Prominent wage/payment display
- Large "Apply Now" or "View Details" button
- Visual indicators: urgency badges, worker count

**Application Card**:
- Status badge (Pending/Accepted/Rejected) with color coding
- Applicant photo or icon placeholder
- Key details: name, skills, contact
- Action buttons: Accept/Reject for hirers

**Profile Card**:
- Large avatar/photo (w-24 h-24 or larger)
- Key info in card format with icons
- Edit button prominent

### Forms
**Input Fields**:
- Large, py-4, text-lg, rounded-lg
- Clear icon prefixes (phone, location, etc.)
- Placeholder text in simple language
- Dropdown with large touch targets

**Image Upload**:
- Large upload area with camera icon
- Preview thumbnails
- Simple tap-to-upload

### Visual Indicators
**Status Badges**:
- rounded-full, px-4 py-2, font-medium
- Large enough to read at glance
- Color-coded (success, warning, info)

**Icons**: Heroicons or Lucide React
- Minimum 24px size, 32px for primary actions
- Accompany all major actions and categories

## Page-Specific Layouts

### Welcome/Role Selection
- Full-screen, centered content
- Two large cards (50vh each on mobile stack)
- "I Need Work" with worker icon
- "I Need Workers" with business icon
- Minimal header, no bottom nav yet

### Dashboards
**Labour Dashboard**:
- Search/filter bar at top (location, category, date)
- Job listings in card grid (1 col mobile, 2 col tablet+)
- Quick stats: Applications pending, Jobs nearby
- Bottom nav: Browse, My Applications, Profile

**Hirer Dashboard**:
- "Post New Job" prominent CTA at top
- Tabs: Active Jobs, Closed Jobs
- Job cards with applicant count badges
- Bottom nav: Jobs, Post, Applicants, Profile

### Job Details Page
- Full-width hero with job image/icon
- Large job title and wage display
- Icon-based details grid: location, date, duration, workers needed
- Prominent "Apply Now" CTA (sticky bottom on mobile)
- Job description in simple paragraphs

### Application Management
- Filterable list view
- Swipe actions on mobile for quick Accept/Reject
- Contact buttons (call, message) easily accessible
- Worker count tracker

## Images
- **Job Listings**: Category-specific placeholder images or hirer-uploaded photos
- **Profile Sections**: User avatars, ID verification photos
- **Welcome Page**: Large illustrative icons or simple graphics for role selection
- **No large hero images** - focus on functional, categorized visuals within cards

## Accessibility & Usability
- Touch targets minimum 44x44px
- High contrast text ratios
- Icon + text for all actions
- Simple, direct language (EN/Hinglish mix)
- Loading states with spinners
- Toast notifications: large, text-lg, auto-dismiss
- Error messages: friendly, actionable

## Animation
**Minimal, purposeful only**:
- Page transitions: simple fade
- Card hover: subtle lift (shadow change)
- Button press: scale(0.98)
- No distracting animations that slow interaction