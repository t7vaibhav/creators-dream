# Creators Dream - Product Requirements Document

## Project Overview
**Project Name:** Creators Dream  
**Type:** Creator-First Platform Website  
**Date Created:** February 3, 2026  
**Status:** MVP Frontend Complete (Mock Data)

## Vision Statement
Creators Dream is India's premier creator-first platform connecting content creators with brands for authentic collaborations, enabling creators to turn their passion into sustainable careers.

## Target Audience

### Primary: Creators (Age 18-35)
- Platforms: Instagram, YouTube, Short-form video
- Mindset: Aspirational, visual, fast-scrolling, emotion-driven
- Needs: Income generation, audience growth, brand partnerships

### Secondary: Brands
- Decision makers: CMOs, founders, marketing managers
- Needs: Authentic creator partnerships, campaign ROI, transparent collaboration

## Brand Identity
- **Primary Color:** Electric Yellow (#FFE500) - Energy, optimism, forward momentum
- **Secondary Colors:** Soft Purple (#9D4EDD), Coral (#FF6B6B)
- **Background:** Dark charcoal (#0a0a0a, #1a1a1a)
- **Typography:** Inter (body), Space Grotesk (headings)
- **Tone:** Energetic, empowering, professional yet relatable

## What's Been Implemented (Frontend with Mock Data)

### ✅ Completed Sections (February 3, 2026)

1. **Header/Navigation**
   - Sticky header with logo
   - Navigation links: Creators, Brands, How It Works, Case Studies
   - Primary CTA: "Join Now" button
   - Mobile-responsive hamburger menu

2. **Hero Section**
   - Large headline: "Where Creators Turn Passion Into Progress"
   - Supporting subtext
   - Dual CTAs: "Get Started" and "Chat with Us"
   - Background with gradient overlay and abstract shapes
   - Animated scroll indicator

3. **Trust Signals**
   - 500+ Active Creators
   - 200+ Brand Partners
   - 1000+ Successful Campaigns
   - Hover animations on numbers

4. **Audience Split**
   - Two interactive cards: "For Creators" and "For Brands"
   - Purple gradient for creators, coral gradient for brands
   - Hover lift effects

5. **For Creators Section**
   - 6 benefit cards with icons:
     * Earn from Brands (DollarSign icon)
     * Grow Your Audience (TrendingUp icon)
     * Trusted Collaborations (Shield icon)
     * Transparent Payments (CreditCard icon)
     * Creative Freedom (Sparkles icon)
     * Expert Support (Users icon)
   - Community imagery section
   - "Start Your Journey" CTA

6. **For Brands Section**
   - Value proposition text
   - 5 key benefits list
   - 4-step flow diagram:
     * Brand Brief
     * Creator Match
     * Content Creation
     * Results
   - "Let's Collaborate" CTA

7. **How It Works**
   - 4-step horizontal process:
     * 01: Join
     * 02: Match
     * 03: Collaborate
     * 04: Grow
   - Connected with visual lines (desktop)
   - "Start Your Journey Today" CTA

8. **Case Studies**
   - 4 case study cards with:
     * Creator image
     * Brand logo
     * Category
     * Result metric
     * Description
   - Hover effects with "View Case Study" link
   - "View All Case Studies" button

9. **Community CTA**
   - Emotional headline: "You Create. We Help You Grow."
   - Glassmorphism card effect
   - Dual CTAs: "Join Now" and WhatsApp

10. **Contact Section**
    - Contact form with:
      * Name field
      * Email field
      * Type selector (Creator/Brand/Other)
      * Message textarea
    - "Send Message" CTA
    - Frontend-only (mock submission with toast notification)

11. **Footer**
    - Logo and brand description
    - Social media links: Instagram, YouTube, LinkedIn, Twitter
    - Three columns of links:
      * Platform (For Creators, For Brands, How It Works, Case Studies)
      * Company (About Us, Blog, Careers, Contact)
      * Legal (Privacy Policy, Terms of Service, Cookie Policy)
    - Copyright and tagline
    - Floating WhatsApp button (bottom-right)
    - Scroll to top button (bottom-left)

### Design Features Implemented
- ✅ Dark theme with electric yellow accents
- ✅ Smooth scroll behavior
- ✅ Micro-interactions and hover effects
- ✅ Glassmorphism effects on cards
- ✅ Gradient overlays and abstract shapes
- ✅ Mobile-responsive design
- ✅ Custom scrollbar with yellow thumb
- ✅ Custom selection color (yellow)
- ✅ Font loading: Inter and Space Grotesk via Google Fonts
- ✅ Lucide React icons throughout

### Mock Data Structure
```javascript
// /app/frontend/src/data/mockData.js
- trustSignals: { creators, brands, campaigns }
- caseStudies: Array of 4 case studies
- creatorBenefits: Array of 6 benefits
- howItWorksSteps: Array of 4 steps
- brandBenefits: Array of 5 benefits
```

## Next Action Items

### Phase 1: Content & Assets
- [ ] Replace placeholder numbers with actual metrics
- [ ] Add real case study data
- [ ] Update WhatsApp number link
- [ ] Add actual blog/career/about page links
- [ ] Create privacy policy, terms of service pages

### Phase 2: Backend Development
When user approves backend development:

#### API Endpoints Needed
```
POST /api/creators/signup - Creator registration
POST /api/brands/signup - Brand registration
POST /api/contact - Contact form submission
GET /api/case-studies - Fetch case studies
GET /api/stats - Get platform statistics (creators, brands, campaigns)
POST /api/creators/profile - Create/update creator profile
POST /api/campaigns - Create brand campaign
GET /api/campaigns - Get matched campaigns
```

#### Database Models
1. **Creators**
   - name, email, password, profile_image
   - platforms (array), followers, niche
   - portfolio_links, bio
   - created_at, updated_at

2. **Brands**
   - company_name, email, password, logo
   - industry, website
   - contact_person, phone
   - created_at, updated_at

3. **CaseStudies**
   - creator_id, brand_id
   - title, description, category
   - result_metric, images
   - created_at

4. **Campaigns**
   - brand_id, title, description
   - budget, requirements, status
   - matched_creators (array)
   - created_at, expires_at

5. **ContactSubmissions**
   - name, email, type, message
   - status, created_at

### Phase 3: Enhanced Features (P1)
- [ ] Creator dashboard
- [ ] Brand dashboard
- [ ] Campaign matching algorithm
- [ ] Payment integration
- [ ] Real-time notifications
- [ ] Analytics and reporting

### Phase 4: Advanced Features (P2)
- [ ] In-app messaging
- [ ] Content approval workflow
- [ ] Performance tracking
- [ ] Review and rating system
- [ ] Creator portfolio builder
- [ ] Campaign templates

## Technical Stack
- **Frontend:** React 19, Tailwind CSS, Shadcn UI components
- **Backend:** FastAPI (Python), MongoDB
- **Icons:** Lucide React
- **Fonts:** Google Fonts (Inter, Space Grotesk)
- **Notifications:** Sonner (toast library)

## Design Guidelines Followed
- Creator-first experience (not corporate/agency style)
- High contrast: Dark backgrounds with electric yellow CTAs
- Bold typography for headlines
- Generous whitespace
- Smooth animations and micro-interactions
- NO stock photos or phone mockups
- Authentic creator imagery
- Professional polish with creative energy

## Success Metrics (To Be Tracked)
- Creator signups per month
- Brand partnership requests
- Campaign completion rate
- User engagement (time on site, scroll depth)
- Conversion rate on CTAs
- WhatsApp chat initiations

---

**Document Version:** 1.0  
**Last Updated:** February 3, 2026  
**Next Review:** After backend implementation
