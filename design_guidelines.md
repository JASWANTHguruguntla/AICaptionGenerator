# Instagram Caption Generator - Design Guidelines

## Design Approach

**Selected Approach:** Hybrid Design System + Reference-Based
- **Primary System:** Material Design principles for content-rich productivity applications
- **Reference Inspiration:** Instagram (clean, image-focused), Notion (content organization), Linear (modern productivity aesthetic)
- **Rationale:** This productivity tool requires structured data display and workflow efficiency while maintaining visual appeal for creative social media users

## Typography System

**Font Stack:**
- Primary: Inter (Google Fonts) - headings, UI elements, navigation
- Secondary: IBM Plex Mono (Google Fonts) - generated captions, hashtags for easy reading

**Hierarchy:**
- Page Titles: text-3xl font-bold (Inter)
- Section Headers: text-xl font-semibold (Inter)
- Card Titles: text-lg font-medium (Inter)
- Body Text: text-base font-normal (Inter)
- Caption Display: text-sm font-normal leading-relaxed (IBM Plex Mono)
- Hashtags: text-xs font-medium (IBM Plex Mono)
- Metadata/Labels: text-xs font-medium uppercase tracking-wide (Inter)

## Layout System

**Spacing Primitives:**
Primary units: 2, 4, 6, 8, 12, 16 (Tailwind scale)
- Micro spacing: p-2, gap-2 (tight elements)
- Standard spacing: p-4, gap-4, mb-6 (common components)
- Section spacing: p-8, py-12, gap-8 (major sections)
- Large spacing: p-16, py-16 (hero, major divisions)

**Grid System:**
- Dashboard: Two-column layout (60/40 split) - main workspace + sidebar history
- Desktop: max-w-7xl container
- Content areas: max-w-4xl for optimal readability
- Cards: Consistent rounded-xl corners throughout

## Core Components

### 1. Main Dashboard Layout
**Structure:**
- Left Panel (60%): Image upload zone, caption generator, editing interface
- Right Sidebar (40%): Caption history with thumbnails, scrollable list
- Responsive: Stack vertically on mobile (sidebar below main content)

### 2. Image Upload Component
**Design:**
- Large drag-and-drop zone (min-h-96)
- Dashed border (border-2 border-dashed) with hover state
- Center-aligned upload icon (Heroicons: CloudArrowUpIcon, size-12)
- Descriptive text: "Drag & drop your image or click to browse"
- Image preview: Full-width with max-h-[500px], object-contain
- Remove/Replace button overlaid on preview (top-right corner with blur backdrop)

### 3. Generated Caption Display
**Layout:**
- White card container (rounded-xl, p-6)
- Caption text area: Multi-line with IBM Plex Mono, line-height relaxed
- Hashtags section: Separated by divider, grid layout for tags
- Action buttons row: "Copy Caption", "Copy Hashtags", "Regenerate", "Save"
- Edit mode: Switch to textarea with character counter

### 4. Caption History Cards
**Structure:**
- Compact card design (p-4, rounded-lg)
- Thumbnail image (square, w-16 h-16, rounded-md, object-cover)
- Caption preview: 2-line truncate
- Timestamp: text-xs with relative time
- Hover state: Slight elevation increase
- Click to load: Expands into main editor

### 5. Navigation Header
**Elements:**
- App logo/title (left-aligned, text-2xl font-bold)
- Primary navigation: "Generator", "History", "Settings" (center or right)
- User avatar/profile (right-aligned, w-10 h-10 rounded-full)
- Icon library: Heroicons (outline style for navigation)

### 6. Action Buttons
**Hierarchy:**
- Primary CTA: "Generate Caption" - prominent, full-width or large
- Secondary actions: "Copy", "Save", "Edit" - outlined or ghost style
- Destructive: "Delete" - subtle, requires confirmation
- Icon-only buttons: Square aspect ratio, p-2.5, with tooltip

### 7. Form Elements
**Input Fields:**
- Standard height: h-12
- Padding: px-4
- Border: border rounded-lg
- Focus state: ring implementation
- Labels: text-sm font-medium mb-2

**Textareas:**
- Min height: min-h-32 for caption editing
- Resize: vertical only
- Character counter: bottom-right corner, text-xs

### 8. Empty States
**Caption History Empty:**
- Centered illustration placeholder (Heroicons: PhotoIcon size-20)
- Encouraging message: "Upload your first image to generate captions"
- Subtle background treatment

### 9. Loading States
**During Generation:**
- Skeleton loaders for caption text
- Spinner icon (Heroicons: ArrowPathIcon with animate-spin)
- Disabled button states during processing

### 10. Toast Notifications
**Position:** Top-right, fixed
**Types:** Success (copy confirmation), Error (upload failure), Info (generation started)
**Auto-dismiss:** 3-4 seconds

## Images Section

**Hero/Header Image:** No large hero image - this is a productivity tool
**In-app Images:**
- User-uploaded images: Dynamic, displayed at upload zone and history thumbnails
- Empty state illustrations: Simple icon-based (Heroicons)
- Placeholder thumbnails: Use gradient backgrounds with upload icon overlay

**Image Requirements:**
- Upload preview: Center-contained, max 500px height, maintain aspect ratio
- History thumbnails: Square crop (1:1), 64x64px, object-cover
- Supported formats indicator: SVG icons for JPG, PNG, WebP

## Responsive Behavior

**Desktop (lg:):** Two-column layout, sidebar visible
**Tablet (md:):** Reduced sidebar width, maintained two-column
**Mobile (base):** Single column stack, history accessible via tab/modal

## Interaction Patterns

- **Click-to-copy:** Single click copies to clipboard with toast confirmation
- **Drag-and-drop:** Visual feedback on drag-over state
- **Inline editing:** Click caption text to enable edit mode
- **Quick actions:** Hover reveals additional buttons on history cards
- **Keyboard shortcuts:** Enter to generate, Cmd/Ctrl+C to copy

## Accessibility

- ARIA labels on all interactive elements
- Keyboard navigation throughout interface
- Focus indicators on all focusable elements
- Alt text requirements for uploaded images
- Screen reader announcements for generated content