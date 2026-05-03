# KII Platform Design Guidelines

## Design Approach

**System**: Modern Professional Platform (inspired by Linear, Notion, and academic portals like ORCID)
**Rationale**: KII is a utility-focused, information-dense platform requiring efficient data entry, clear hierarchy, and professional credibility for institutional adoption.

## Core Design Principles

1. **Academic Credibility**: Clean, professional aesthetic that earns institutional trust
2. **Efficiency First**: Streamlined workflows for busy researchers
3. **Data Clarity**: Clear hierarchy for metrics, profiles, and opportunities
4. **Meaningful Recognition**: Sophisticated badge system that feels earned, not gamified

---

## Typography

**Primary Font**: Inter (Google Fonts) - modern, readable at all sizes
**Secondary Font**: System UI fallback for data tables

**Scale**:
- Hero/Page Titles: text-4xl font-bold (36px)
- Section Headers: text-2xl font-semibold (24px)
- Card Titles: text-lg font-medium (18px)
- Body Text: text-base (16px)
- Metadata/Labels: text-sm text-gray-600 (14px)
- Table Data: text-sm (14px)

---

## Layout System

**Spacing Units**: Tailwind 4, 6, 8, 12, 16 units
- Component padding: p-6 to p-8
- Section spacing: space-y-8 to space-y-12
- Card gaps: gap-6
- Form field spacing: space-y-4

**Container Strategy**:
- Dashboard content: max-w-7xl mx-auto px-6
- Forms/Detail views: max-w-3xl mx-auto
- Full-width tables: w-full with inner constraints

---

## Component Library

### Navigation
**Top Navigation Bar**:
- Full-width with max-w-7xl container
- Height: h-16
- Logo left, main nav center, profile/notifications right
- Sticky positioning (sticky top-0)
- Subtle border-bottom

**Side Navigation** (Dashboard):
- Fixed left sidebar, w-64
- Collapsible on tablet/mobile
- Clear visual hierarchy for role-specific sections

### Cards

**Opportunity Card**:
- Border with subtle shadow on hover
- Padding: p-6
- Structure: Partner logo/icon → Title (text-lg font-semibold) → Metadata row (deadline, sector, region) → Description snippet → CTA button
- Spacing: space-y-3

**Engagement Card** (Timeline):
- Left border accent (border-l-4)
- Date badge positioned top-left
- Type icon + title + partner
- Compact padding: p-4

**Profile Stats Card**:
- Grid layout for metrics (grid-cols-3)
- Large number (text-3xl font-bold) above label
- Subtle background

### Forms

**Input Fields**:
- Height: h-12
- Padding: px-4
- Border with focus ring
- Labels above (text-sm font-medium mb-2)
- Helper text below (text-sm)

**Multi-Step Forms** (Onboarding):
- Progress indicator at top (step numbers or progress bar)
- One section per viewport
- Clear "Next"/"Back" navigation
- Field validation with inline error messages

### Badges & Recognition

**Badge Display**:
- Icon-based with subtle background glow
- Size variations: Small (profile preview) → Medium (earned badges grid) → Large (achievement modal)
- Locked vs. earned states (grayscale vs. full saturation)
- Tooltip on hover explaining criteria

**Badge Grid**:
- grid-cols-2 md:grid-cols-3 lg:grid-cols-4
- gap-4
- Each badge: aspect-square with centered content

### Tables

**Engagement Log Table**:
- Striped rows (even row background)
- Sticky header
- Row height: h-14
- Columns: Date | Type | Partner | Sector | Region | Actions
- Sortable headers with arrow indicators
- Hover state on rows

**Admin Dashboard Table**:
- Filterable columns
- Export button (top-right)
- Pagination at bottom

### Opportunity Board

**Filter Sidebar** (left):
- w-64, sticky
- Checkbox groups for: Sector, Region, Engagement Type, Deadline
- "Clear All" and "Apply" buttons

**Opportunity Grid** (main):
- grid-cols-1 md:grid-cols-2 gap-6
- Each card leads to detail view

---

## Dashboard Layouts

**Academic Dashboard**:
- Welcome header with user name + quick stats (4-col grid)
- Two-column layout: "Recent Opportunities" (left 2/3) | "Your Activity" timeline (right 1/3)
- Prominent "Log Engagement" CTA button (top-right)

**Admin Dashboard**:
- Metrics overview cards (grid-cols-4)
- Visualization area (charts for engagement trends)
- Filterable data table below
- Export and reporting tools accessible

**Partner Dashboard**:
- Posted opportunities list
- Match suggestions from academics
- Response tracking

---

## Page-Specific Guidelines

### Welcome/Landing (Pre-Auth)
- Hero section (h-screen or min-h-[600px])
- Split layout: Left text (60%) → headline, tagline, "Get Started" CTA | Right image/illustration (40%) showing platform benefit
- Three-column benefits grid below hero
- Social proof section (institutional logos)
- Final CTA section

### Role Selection
- Centered layout (max-w-4xl)
- Two-card choice: "I'm an Academic Researcher" | "I'm a Partner Organization"
- Each card: icon, title, description (3-4 lines), "Continue as..." button
- Card hover effect: subtle lift with shadow

### Profile Page
- Header section: Avatar + Name + Institution + Edit button
- Tabs: Overview | Engagement History | Badges | Settings
- Overview: Bio, research interests (tags), expertise areas (grid), contact info
- Engagement History: Timeline view with cards
- Badges: Grid display with progress indicators

---

## Images

**Hero Section**: Yes, large hero image
- Position: Right side of split hero or full-width background with overlay
- Content: Academic collaboration scene (researchers discussing, whiteboard sessions) or abstract knowledge-connection visualization
- Treatment: Slight overlay for text readability if background

**Profile Avatars**: Circular, consistent sizes (w-10 h-10 for small, w-24 h-24 for profile headers)

**Partner Logos**: Displayed in opportunity cards and partner listings, contained within fixed dimensions

**Badge Icons**: Custom illustrated icons representing achievement types, vibrant but professional

---

## Interaction Patterns

**Loading States**: Skeleton screens matching content layout
**Empty States**: Centered icon + message + CTA for "Log First Engagement" or "Explore Opportunities"
**Success Confirmations**: Toast notifications (top-right)
**Modal Overlays**: Centered, max-w-2xl, backdrop blur

---

## Responsive Strategy

- Desktop-first for dashboard (min-width: 1024px optimal)
- Sidebar collapses to hamburger menu on tablet
- Cards stack to single column on mobile
- Tables convert to card view on mobile
- Maintain full functionality across breakpoints