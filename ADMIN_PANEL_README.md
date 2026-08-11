# Pact Paradox Admin Panel

A complete admin dashboard for managing all website content.

## 🔐 Access

**URL:** `http://localhost:3000/admin/login`

**Default Credentials:**
- Email: `admin@pactparadox.com`
- Password: `admin1234`

> ⚠️ **Security Note:** Change these credentials immediately in production. Set environment variables:
> - `ADMIN_EMAIL`
> - `ADMIN_PASSWORD`
> - `SESSION_SECRET`

## 📁 Features

The admin panel provides complete CRUD management for:

### Content Management
- **Services** - All 21+ services with categories, features, benefits, and process steps
- **Blog Posts** - Articles with categories, authors, dates, and excerpts
- **Portfolio** - Project showcases with stats, before/after, client names
- **Case Studies** - In-depth client success stories with results and quotes
- **Testimonials** - Client quotes with name, role, and company
- **Pricing Plans** - Subscription tiers with features and featured flag
- **FAQ** - Questions and answers shown on pricing and FAQ pages
- **Team Members** - Staff profiles with bios, avatars, and LinkedIn links

### Site Configuration
- **Site Settings** (Tabbed interface)
  - Contact Info: Email, phone, address, business hours
  - Social Links: LinkedIn, Instagram, Twitter, Facebook, YouTube, TikTok
  - Clients: Client names for homepage marquee
  - Stats: Homepage statistics (e.g., "312% Average organic growth")
  - Process: Process steps and industries served

### Inbound
- **Newsletter Subscribers** - View all subscribers, export to CSV, remove subscribers
- **Contact Enquiries** - View messages from contact form with detail modal and email reply link

## 🏗️ Architecture

### File Structure
```
src/
├── app/
│   ├── admin/
│   │   ├── (protected)/          # Auth-guarded routes
│   │   │   ├── page.tsx          # Dashboard (at /admin)
│   │   │   ├── layout.tsx        # Auth guard + AdminShell wrapper
│   │   │   ├── services/page.tsx
│   │   │   ├── blog/page.tsx
│   │   │   ├── portfolio/page.tsx
│   │   │   ├── case-studies/page.tsx
│   │   │   ├── testimonials/page.tsx
│   │   │   ├── pricing/page.tsx
│   │   │   ├── faq/page.tsx
│   │   │   ├── team/page.tsx
│   │   │   ├── settings/page.tsx
│   │   │   ├── subscribers/page.tsx
│   │   │   └── enquiries/page.tsx
│   │   ├── login/page.tsx        # Login page
│   │   └── layout.tsx            # Skips public navbar/footer
│   └── api/admin/
│       ├── login/route.ts        # POST login endpoint
│       └── logout/route.ts       # POST logout endpoint
├── components/admin/
│   ├── admin-sidebar.tsx         # Left sidebar navigation
│   ├── admin-shell.tsx           # Layout wrapper with sidebar
│   └── admin-ui.tsx              # Reusable UI components
└── lib/
    ├── admin-auth.ts             # Session management
    └── admin-api.ts              # API helpers
```

### Authentication
- **Session-based** auth using HTTP-only cookies
- Sessions expire after 8 hours
- Protected routes wrapped in `(protected)` group with layout guard
- Login redirects to dashboard, protected pages redirect to login if unauthenticated

### API Integration
All admin pages communicate with your backend API at `process.env.NEXT_PUBLIC_API_URL`:

- **GET** `/api/services` - List all services
- **POST** `/api/services` - Create new service
- **PUT** `/api/services/{slug}` - Update service
- **DELETE** `/api/services/{slug}` - Delete service

Similar endpoints exist for: `blog`, `portfolio`, `case-studies`, `testimonials`, `pricing`, `faqs`, `team`, `homepage`, `newsletter/subscribers`, `contact/submissions`.

> **Note:** The frontend is complete but you need to implement these API endpoints on your backend. The admin makes standard REST calls expecting JSON responses.

## 🎨 UI Components

Located in `src/components/admin/admin-ui.tsx`:

- `AdminPageHeader` - Page title with optional action button
- `StatCard` - Dashboard metric cards
- `AdminTable` / `AdminTableRow` / `AdminTableCell` - Data tables
- `AdminModal` - Modal dialogs
- `FormField` - Form input wrapper with labels
- `TagsInput` - Multi-value tag input (press Enter or comma to add)
- `SaveButton` / `AddButton` / `EditButton` / `DeleteButton` - Action buttons
- `ConfirmDeleteModal` - Delete confirmation dialog
- `EmptyState` - Empty list placeholder
- `Badge` - Status badges
- `AdminAlert` - Error/success messages
- `TableSkeleton` - Loading skeleton

## 🔧 Customization

### Change Admin Credentials
Set environment variables in `.env.local`:
```env
ADMIN_EMAIL=your-email@domain.com
ADMIN_PASSWORD=your-secure-password
SESSION_SECRET=your-random-secret-string
```

### Add New Content Type
1. Create a new page in `src/app/admin/(protected)/your-section/page.tsx`
2. Add the route to `NAV` array in `admin-sidebar.tsx`
3. Follow the pattern from existing pages (Services, Blog, etc.)

### Styling
The admin uses Tailwind with a dark theme based on the site's design system. Key colors:
- Background: `oklch(0.1 0.004 285)` (very dark blue-gray)
- Primary: `oklch(0.634 0.235 27.5)` (vermilion accent)
- Text: White with various opacity levels

## 🚀 Development

Start the dev server:
```bash
npm run dev
```

Visit: `http://localhost:3000/admin/login`

Build for production:
```bash
npm run build
```

## 📝 Notes

- All forms include client-side validation
- Delete operations show confirmation modals
- Empty states guide users to add content
- Responsive design works on mobile and desktop
- TypeScript types match the API response structures
- No external admin libraries — built from scratch with Radix UI primitives

## 🔒 Security Checklist for Production

- [ ] Change default admin credentials
- [ ] Use strong SESSION_SECRET (32+ random characters)
- [ ] Enable HTTPS only (set `secure: true` in cookie options)
- [ ] Implement rate limiting on login endpoint
- [ ] Add CSRF protection
- [ ] Use a real database for session storage (not in-memory)
- [ ] Implement role-based access control if needed
- [ ] Add audit logging for admin actions
- [ ] Set up IP allowlisting if appropriate

## 📞 Support

For issues or questions, refer to the main project documentation or contact the development team.

---

**Built for Pact Paradox** | Admin Panel v1.0
