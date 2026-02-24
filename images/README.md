# Image Assets for GoFish.Rocks

## Current Status
✅ **Using high-quality Unsplash images** for professional presentation
✅ **All images are optimized** for web performance and mobile loading
✅ **Maritime/fishing theme** - boats, charters, ocean scenes

## Production Image Requirements

### Logo & Branding
**gofish-logo.svg** (Currently placeholder)
- Vector format for scalability
- Primary logo: Horizontal layout with text
- Icon version: Symbol only for favicons
- Colors: #0ea5e9 (primary blue) on white/transparent

### Hero Section Images
**Currently Using:**
- Hero boat: `https://images.unsplash.com/photo-1544551763-46a013bb70d5` (600x400px)

**Recommended for Production:**
- Professional fishing charter boat in action
- Crystal clear water, sunny conditions
- Shows passengers having great experience
- High resolution: 1200x800px minimum

### Testimonial Photos
**Currently Using:**
- Captain Mike: `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e`
- Captain Sarah: `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d`
- Captain James: `https://images.unsplash.com/photo-1500648767791-00dcc994a43e`

**For Production:**
- Real customer photos (with permission)
- Professional headshots of actual charter captains
- Diverse representation (age, gender, location)
- Consistent lighting and quality

### Additional Images Needed

**Feature Section Icons**
- Calendar/booking interface screenshots
- Payment processing graphics  
- Mobile app mockups
- Analytics dashboard previews

**Background Elements**
- Subtle ocean wave patterns
- Maritime texture overlays
- Boat/anchor decorative elements

**Customer Logos**
- Charter company logos (with permission)
- Industry association badges
- Security/compliance certifications
- Awards and recognition graphics

## Image Optimization Guidelines

### File Formats
- **Photos:** WebP (primary), JPG (fallback)
- **Graphics/Icons:** SVG (preferred), PNG (fallback)
- **Logos:** SVG for scalability

### Size Specifications
- **Hero Images:** 1200x800px (3:2 ratio)
- **Testimonial Photos:** 200x200px (1:1 ratio, circular crop)
- **Feature Icons:** 80x80px (1:1 ratio)
- **Logos:** Various, maintain aspect ratios

### Performance Requirements
- **File Size:** <100KB per image (WebP compressed)
- **Loading:** Lazy loading implemented for below-fold images
- **Responsive:** Multiple sizes for different screen densities
- **Alt Text:** Descriptive for accessibility and SEO

## SEO Image Optimization

### File Naming Convention
- Use descriptive names: `fishing-charter-boat-sunset.jpg`
- Include keywords: `charter-booking-software-dashboard.png`
- Avoid generic names: `image1.jpg`, `screenshot.png`

### Alt Text Strategy
- Descriptive and keyword-rich
- "Professional fishing charter boat with happy customers in Gulf of Mexico"
- "Charter captain using GoFish.Rocks booking software on tablet"

### Schema Markup
Add structured data for business images:
```json
{
  "@type": "ImageObject",
  "url": "https://gofish.rocks/images/fishing-charter-boat.jpg",
  "width": "1200",
  "height": "800",
  "caption": "Professional fishing charter boat used by GoFish.Rocks customers"
}
```

## Brand Photography Guidelines

### Style Guide
- **Mood:** Professional, trustworthy, successful
- **Colors:** Ocean blues, clean whites, sunset oranges
- **Composition:** Clean, uncluttered, action-oriented
- **People:** Happy customers, confident captains, successful businesses

### Shot List for Professional Photography
1. **Hero Shot:** Modern charter boat with customers, beautiful water
2. **Captain Portraits:** 3-5 real customers using the platform
3. **Action Shots:** Booking process, happy customers, successful trips
4. **Details:** Software interface, mobile booking, payment processing
5. **Lifestyle:** Charter business success, profitable operations

### Usage Rights
- Ensure proper licensing for all images
- Get model releases for people in photos
- Secure commercial use rights
- Credit photographers when required

## Implementation Notes

### Current Placeholder System
- All images load from Unsplash CDN
- No local image files (reduces repo size)
- Easy to swap for production images
- Maintains consistent aspect ratios

### Production Migration
1. **Collect/create professional images**
2. **Optimize for web (compression, sizing)**
3. **Upload to hosting/CDN**
4. **Update image URLs in HTML/CSS**
5. **Test loading performance**
6. **Implement lazy loading**

### CDN Recommendations
- **Cloudflare Images:** Automatic optimization and resizing
- **AWS CloudFront:** Scalable, fast global delivery
- **Netlify Large Media:** Integrated with hosting platform
- **ImageKit:** Advanced optimization and transformations

---

**Current Status:** Professional presentation with placeholder images
**Next Step:** Replace with custom photography and branded assets
**Priority:** Logo creation, then hero images, then testimonial photos