# AURASPACE INTERIORS — PROJECT DOCUMENTATION

## 01. Project Configuration

- Project Number: 13
- Business Name: AuraSpace Interiors
- Website Type: Multi-Page Website
- Business Category: Interior Design Services
- Brand Tagline: Designing Spaces, Inspiring Living.
- Project Folder: auraspace-interiors
- Project Root: D:\web-projects\auraspace-interiors
- Operating System: Windows
- Terminal: Windows PowerShell
- Code Editor: Visual Studio Code
- Information Status: DEMONSTRATION INFORMATION
- Website Development: COMPLETED
- Backend Integration: COMPLETED
- Final Quality Assurance: APPROVED — LIMITATIONS RECORDED
- GitHub Deployment: LIVE
- Last Updated: 09 December 2026

AuraSpace Interiors is a portfolio demonstration website,
not an operating interior design business.

## 02. Brand Identity

- Primary Colour: Deep Forest Green (#30483F)
- Secondary Colour: Muted Champagne Gold (#B89B72)
- Favicon: assets/images/logo/favicon.svg
- Wordmark: assets/images/logo/business-logo.svg

The favicon and business wordmark must remain separate
assets and must be reused in the Navbar and Footer.

## 03. Homepage Section Architecture

| No. | Section Name | ID | CSS Class |
|---|---|---|---|
| 01 | Hero | hero | hero-section |
| 02 | About Us | about | about-section |
| 03 | Our Services | services | services-section |
| 04 | Featured Projects | projects | projects-section |
| 05 | Why Choose Us | why-choose-us | why-choose-us-section |
| 06 | Our Design Process | process | process-section |
| 07 | Design Inspirations | inspirations | inspirations-section |
| 08 | Frequently Asked Questions | faqs | faqs-section |
| 09 | Contact / CTA | contact | contact-section |

Every homepage section also uses the shared section class.

Preserve the approved section order, IDs and classes.

## 04. Stylesheet Loading Order

### A. Homepage

1. assets/css/variables.css
2. assets/css/base.css
3. assets/css/layout.css
4. assets/css/header.css
5. assets/css/footer.css
6. assets/css/landing-page.css
7. assets/css/responsive.css

### B. Inner Pages

1. assets/css/variables.css
2. assets/css/base.css
3. assets/css/layout.css
4. assets/css/header.css
5. assets/css/footer.css
6. assets/css/inner-pages.css
7. Page-specific stylesheet
8. assets/css/responsive.css

responsive.css must load last.

### C. Inner-Page Stylesheets

| HTML File | Page-Specific Stylesheet |
|---|---|
| about.html | assets/css/inner-pages/about.css |
| modular-kitchens.html | assets/css/inner-pages/modular-kitchens.css |
| residential-interiors.html | assets/css/inner-pages/residential-interiors.css |
| office-interiors.html | assets/css/inner-pages/office-interiors.css |
| customized-decor.html | assets/css/inner-pages/customized-decor.css |
| projects.html | assets/css/inner-pages/projects.css |
| services.html | assets/css/inner-pages/services.css |
| inspirations.html | assets/css/inner-pages/inspirations.css |
| privacy-policy.html | assets/css/inner-pages/legal.css |
| terms-and-conditions.html | assets/css/inner-pages/legal.css |
| sitemap.html | assets/css/inner-pages/legal.css |

## 05. JavaScript Loading Order

### Homepage

1. assets/js/main.js
2. assets/js/landing-page.js
3. assets/js/enquiry.js

### Inner Pages

1. assets/js/main.js

All existing script references must use defer.

### JavaScript Responsibilities

main.js:

- Global website initialization.
- Sticky Navbar height synchronization.
- Mobile navigation.
- Explore This Page dropdown.
- Active section tracking.
- Shared Footer initialization.

landing-page.js:

- Homepage-specific interactions.
- Homepage FAQ functionality.

enquiry.js:

- Enquiry form validation.
- Country code and phone number handling.
- Submission state management.
- Google Apps Script communication.
- Request ID and payload fingerprint generation.
- Pending enquiry recovery.
- Backend storage confirmation.
- Duplicate submission prevention mechanisms.
- Loading, success and error messages.

## 06. Global CSS Responsibilities

variables.css:

Global design tokens, colours, typography, spacing,
header height and viewport calculations.

base.css:

CSS resets, typography, accessibility, media defaults
and document behaviour.

layout.css:

Shared container, section layout, viewport-conscious
section sizing and anchor alignment.

header.css:

Sticky header, branding, navigation and CTA foundations.

footer.css:

Footer layout, branding, columns and bottom bar.

landing-page.css:

Homepage foundations and individual section designs.

inner-pages.css:

Shared inner-page foundations and layout conventions.

Page-specific inner-page stylesheets:

Individual inner-page section designs and responsive
adjustments.

legal.css:

Shared Privacy Policy, Terms & Conditions and
HTML Sitemap styling.

responsive.css:

Global responsive behaviour and breakpoint coordination.

## 07. Global HTML Integration Contract

### A. Shared Layout

- Shared Container: .container
- Homepage Main Element: .homepage
- Homepage Shared Section Class: .section
- Section Content: .section-content
- Main Content ID: main-content

### B. Navbar Selectors

- Header: .site-header
- Header Container: .header-container
- Brand Wrapper: .header-brand
- Favicon: .brand-icon
- Business Wordmark: .brand-wordmark
- Navigation: .primary-nav
- Navigation ID: primary-navigation
- Navigation List: .nav-list
- Navigation Item: .nav-item
- Navigation Link: .nav-link
- Header Actions: .header-actions
- Primary CTA: .header-cta
- Mobile Menu Toggle: .nav-toggle
- Mobile Toggle Icon: .nav-toggle-icon
- Mobile Menu Open State: .primary-nav.is-open

The header container must reuse the shared .container
class.

### C. Mobile Navigation Accessibility

The navigation toggle must be a native button.

Required attributes:

- type="button"
- aria-controls="primary-navigation"
- aria-expanded="false"
- aria-label="Open navigation"

The navigation element must use:

- id="primary-navigation"
- class="primary-nav"

Preserve keyboard accessibility, Escape-key handling
and focus management.

### D. Explore This Page Dropdown

- Dropdown Wrapper: .page-explore
- Dropdown Toggle: .page-explore-toggle
- Dropdown Menu: .page-explore-menu
- Dropdown Menu ID: page-explore-menu
- Dropdown Links: .page-explore-link

The dropdown must use the actual section IDs of its
corresponding inner page.

Preserve the existing interaction behaviour and
accessibility attributes.

### E. Global Footer

- Footer Placeholder ID: global-footer
- Footer: .site-footer
- Main Footer Area: .footer-main
- Shared Container: .container

The shared Footer is initialized through main.js.

Preserve the centralized Footer implementation.

The current legal page link must remain bold and
non-clickable on its corresponding page.

## 08. Global Layout Contract

- Use one shared horizontal content container.
- Align section content with the Navbar brand-side
  and CTA-side container boundaries.
- Allow full-width section backgrounds.
- Do not redefine the global container in each section.
- Prevent horizontal overflow.
- Allow content to expand naturally.

## 09. Sticky Header Contract

- Header Position: Sticky
- Header Top Position: 0
- Global Height Variable: --header-height
- Desktop Baseline Height: 88px
- Tablet Baseline Height: 76px
- Mobile Baseline Height: 68px

The actual rendered header height is synchronized
through main.js.

The sticky header remains in normal document flow.

Do not add unnecessary body padding to compensate
for a fixed header.

## 10. Section Height Contract

Desktop homepage and applicable inner-page sections
target the available viewport height excluding the
sticky header.

Use the existing viewport-conscious minimum-height
strategy.

Maintain balanced vertical breathing space.

Section padding must be included in layout calculations.

Sections must expand naturally when necessary.

Do not clip essential content or introduce nested
section scrolling.

Legal and utility pages may use natural content heights.

## 11. Anchor Navigation Contract

Use native browser anchor navigation.

The global CSS scroll offset is controlled by:

scroll-padding-top: var(--header-height);

Do not introduce duplicate header-based scroll offsets.

Do not introduce separate JavaScript scrolling logic.

Respect reduced-motion preferences.

Account for browser scroll clamping near the bottom
of the document.

## 12. Responsive Breakpoints

- Large Desktop: 1280px and above
- Small Desktop: 1024px to 1279px
- Tablet: 768px to 1023px
- Mobile: Below 768px
- Small Mobile: Below 480px

Desktop navigation switches to collapsible navigation
below 1280px.

Desktop viewport-conscious section sizing begins
at 1024px.

## 13. Global Foundation Protection

- Preserve approved global layout rules.
- Reuse existing CSS variables.
- Reuse the shared container.
- Keep section-specific styling isolated.
- Do not introduce duplicate scrolling systems.
- Diagnose actual causes before changing global code.
- Obtain approval before modifying established
  global behaviour.
- Re-test affected sections after approved changes.
- Preserve all completed website pages.
- Do not create or rename pages without approval.

## 14. Backend Configuration

### A. Integration Status

- Backend Status: COMPLETED
- Google Apps Script Deployment: COMPLETED
- Google Sheets Integration: COMPLETED
- Enquiry Form Integration: COMPLETED
- Administrator Email Notification: TESTED
- Customer Acknowledgement Email: TESTED
- Professional HTML Email Templates: IMPLEMENTED
- Website GitHub Deployment: LIVE

### B. Backend Technologies

- Google Apps Script
- Google Sheets
- Google email services
- Vanilla JavaScript
- Browser Session Storage
- Web Crypto API

### C. Enquiry Form Configuration

- Page: index.html
- Section ID: contact
- Form ID: contact-form
- Phone Input ID: contact-phone
- Status Element ID: contact-form-status
- Frontend Script: assets/js/enquiry.js
- Default Phone Country Code: +91

### D. Enquiry Form Fields

- Customer Name
- Email Address
- Phone Number
- Project Type
- Customer Message
- Hidden anti-spam field

### E. Google Sheets Configuration

- Spreadsheet: AuraSpace Interiors
- Primary Worksheet: Data
- Supporting Worksheet: Request Status

Primary worksheet columns:

1. Timestamp
2. Enquiry ID
3. Customer Name
4. Email Address
5. Phone Number
6. Project Type
7. Customer Message
8. Owner Email Status
9. Customer Email Status
10. Submission Status
11. Request ID
12. Payload Fingerprint
13. Owner Email Attempt At
14. Customer Email Attempt At

### F. Submission Workflow

1. Validate the enquiry form.
2. Generate a unique request ID.
3. Generate a payload fingerprint.
4. Preserve pending request information in session storage.
5. Display the loading state.
6. Submit the enquiry to Google Apps Script.
7. Process and store the enquiry in Google Sheets.
8. Process administrator and customer email notifications.
9. Confirm backend storage through the confirmation endpoint.
10. Display success after storage confirmation.
11. Reset the form following confirmed success.
12. Automatically clear the success message after five seconds.

Unconfirmed submissions retain their request information
to support recovery and avoid unnecessary duplicate records.

### G. Backend Protection

Implemented mechanisms include:

- Frontend and backend validation.
- Hidden anti-spam field.
- Unique request identifiers.
- SHA-256 payload fingerprints.
- Duplicate request detection.
- Pending submission recovery.
- Submission timeout handling.
- Separate email processing statuses.
- Secure-context browser requirements.

These mechanisms do not constitute a guarantee against
all abuse, data loss or security risks.

### H. Email Notifications

Administrator notification:

- Enquiry identification.
- Customer contact details.
- Selected project type.
- Customer message.
- Professional branded HTML layout.

Customer acknowledgement:

- Enquiry acknowledgement.
- Submitted enquiry details.
- Professional branded HTML layout.
- Clarification that acknowledgement does not constitute
  a confirmed consultation or service agreement.

Email status "Send Accepted" represents acceptance by
the sending service, not guaranteed inbox delivery.

Actual inbox receipt was confirmed for the completed
test submissions.

### I. Backend Verification

| Test | Status |
|---|---|
| Valid enquiry submission | PASSED |
| Loading message | PASSED |
| Google Sheets record creation | PASSED |
| Confirmed success message | PASSED |
| Form reset | PASSED |
| Automatic success message removal | PASSED |
| Administrator email receipt | PASSED |
| Customer acknowledgement receipt | PASSED |
| Redesigned HTML email templates | PASSED |
| Live GitHub Pages integration | PASSED — successful submission and both email receipts |
| Comprehensive independent edge-case audit | PENDING |

### J. Backend Configuration Protection

The project-specific Google Apps Script endpoint is
configured in assets/js/enquiry.js.

Do not publish private spreadsheet links, credentials,
private account details or customer enquiry records
in project documentation or public repositories.

The backend deployment is separate from the
GitHub Pages website deployment.

### K. Backend Reference Files

Reference Folder:

D:\Master Prompts\Backend Requirements

Reference Files:

- Apps Script.txt
- enquiry.js
- Backend Integration Master Prompt.txt

The saved implementation references reflect the
AuraSpace Interiors backend.

Future projects must use their own approved branding,
spreadsheet, configuration and deployment endpoint.

## 15. Deployment Configuration

- GitHub Repository: https://github.com/techglowsolutionsindia/auraspace-interiors (repository address inferred from live URL; direct repository verification not recorded here)
- GitHub Pages URL: https://techglowsolutionsindia.github.io/auraspace-interiors/
- Official Domain: NOT AVAILABLE
- Social Sharing Image: NOT CONFIRMED
- Website Deployment Status: LIVE
- Live Website Verification: TARGETED CHECKS COMPLETED; final synchronization pending
- Final Project Backup: PENDING

Do not invent public URLs, repository details or
canonical addresses.

Complete the final quality assurance process before
proceeding with website deployment.

## 16. Browser Integration Verification

### A. Completed Testing

The following testing was completed and confirmed
during the website development workflow:

- Homepage and inner-page navigation.
- Desktop, tablet and mobile layouts.
- Sticky Navbar behaviour.
- Mobile navigation.
- Explore This Page navigation.
- Section-anchor navigation.
- CTA destinations.
- Project and service links.
- Shared Footer integration.
- Legal page navigation.
- Website-wide consolidated navigation testing.
- Enquiry form submission and backend integration.

### B. Verification Status

| Verification Area | Status |
|---|---|
| Homepage development | COMPLETED |
| Individual inner-page development | COMPLETED |
| Individual inner-page testing | PASSED |
| Consolidated navigation testing | PASSED |
| Desktop responsive review | PASSED |
| Tablet responsive review | PASSED |
| Mobile responsive review | PASSED |
| Backend successful submission testing | PASSED |
| Legal content synchronization | COMPLETED |
| Final independent code audit | PARTIALLY VERIFIED |
| Comprehensive accessibility audit | PARTIALLY VERIFIED |
| Cross-browser compatibility audit | TARGETED CHROME AND EDGE CHECKS COMPLETED |
| Browser zoom and larger-text audit | TARGETED 200% VISUAL CHECKS PASSED |
| Final console and network audit | UNVERIFIED |
| Performance audit | HOMEPAGE LIGHTHOUSE COMPLETED |
| Live website verification | TARGETED CHECKS COMPLETED — see Section 31 |

Completed testing statuses reflect previously performed
and confirmed development tests.

Do not treat these results as a substitute for the
final comprehensive website audit.

## 17. Development Workflow

### A. Homepage Development Master Prompts

Folder:

D:\Master Prompts\01 Homepage Development Master Prompts

| Prompt | Purpose | Status |
|---|---|---|
| 01 | Business Details and Brand Tagline | COMPLETED |
| 02 | Website Architecture and Navigation | COMPLETED |
| 03 | Favicon and Business Logo | COMPLETED |
| 04 | Project Foundation and Global Code | COMPLETED |
| 05 | Homepage HTML Foundation | COMPLETED |
| 06 | Section Design Exploration | COMPLETED |
| 07 | Actual Section Development | COMPLETED |
| 08 | Buttons, Links and Navigation Testing | COMPLETED |
| 09 | Enquiry Form and Backend Integration | COMPLETED |
| 10 | Configuration and Documentation | Covered by Inner Prompt 07 |
| 11 | Website Audit and Quality Assurance | Covered by Inner Prompt 08 |
| 12 | GitHub Deployment and Live Verification | IN PROGRESS — documentation and backup pending |
| 13 | Inner Page Identification and HTML Filenames | COMPLETED |

### B. Inner Page Development Master Prompts

Folder:

D:\Master Prompts\02 Inner Page Development Master Prompts

| Prompt | Purpose | Status |
|---|---|---|
| 01 | First Inner Page Foundation & Structure Generator | COMPLETED |
| 02 | Reusable Template & Remaining Inner Page File Generator | COMPLETED |
| 03 | Individual Inner Page Foundation & Structure Generator | COMPLETED |
| 04 | Inner Page Section Design Exploration | COMPLETED |
| 05 | Inner Page Actual Section Development | COMPLETED |
| 06 | Inner Page Navigation & Functionality Testing | COMPLETED |
| 07 | Inner Page Configuration & Documentation Updates | COMPLETED AND APPROVED |
| 08 | Inner Page Complete Audit & Quality Assurance | COMPLETED AND APPROVED |

## 18. Approved Website Page Inventory

### A. Inventory Configuration

- Homepage: 1
- Approved Inner Pages: 11
- Total Website Pages: 12
- Completed Website Pages: 12
- Remaining Website Pages: 0
- Page Development Progress: 100%
- Total Content Sections: 71

Introductory legal headings, Navbar and Footer are
excluded from content section counts.

### B. Authoritative Page Inventory

| No. | Page Name | HTML Filename | Category | Sections | Development |
|---|---|---|---|---|---|
| 01 | Homepage | index.html | Main | 9 | COMPLETED |
| 02 | About Us | about.html | Business | 6 | COMPLETED |
| 03 | Modular Kitchens | modular-kitchens.html | Service | 5 | COMPLETED |
| 04 | Residential Interiors | residential-interiors.html | Service | 5 | COMPLETED |
| 05 | Office Interiors | office-interiors.html | Service | 5 | COMPLETED |
| 06 | Customized Décor | customized-decor.html | Service | 6 | COMPLETED |
| 07 | Our Projects | projects.html | Portfolio | 6 | COMPLETED |
| 08 | Our Services | services.html | Business | 6 | COMPLETED |
| 09 | Design Inspirations | inspirations.html | Inspiration | 6 | COMPLETED |
| 10 | Privacy Policy | privacy-policy.html | Legal | 5 | COMPLETED |
| 11 | Terms & Conditions | terms-and-conditions.html | Legal | 8 | COMPLETED |
| 12 | Sitemap | sitemap.html | Utility | 4 | COMPLETED |

### C. Indexing Status

Development-stage pages used noindex, nofollow. Live homepage SEO results improved; final page-specific directives require confirmation from deployed source.

### D. Inventory Protection

All approved website pages must be retained.

Do not create separate project-detail pages.

Do not delete services.html or inspirations.html.

Any inventory change requires explicit approval and
a corresponding documentation update.

## 19. Inner-Page Section Architecture

### A. About Us — about.html

| No. | Section Name | ID | CSS Class |
|---|---|---|---|
| 01 | About Hero | about-hero | about-hero-section |
| 02 | Our Story | our-story | our-story-section |
| 03 | Vision & Mission | vision-mission | vision-mission-section |
| 04 | Design Philosophy | design-philosophy | design-philosophy-section |
| 05 | Core Values | core-values | core-values-section |
| 06 | Consultation CTA | about-cta | about-cta-section |

### B. Modular Kitchens — modular-kitchens.html

| No. | Section Name | ID | CSS Class |
|---|---|---|---|
| 01 | Modular Kitchens Hero | modular-kitchens-hero | modular-kitchens-hero-section |
| 02 | Modular Kitchen Layouts | kitchen-layouts | kitchen-layouts-section |
| 03 | Materials & Finishes | kitchen-materials | kitchen-materials-section |
| 04 | Smart Storage & Functionality | kitchen-storage | kitchen-storage-section |
| 05 | Consultation CTA | kitchen-consultation | kitchen-consultation-section |

### C. Residential Interiors — residential-interiors.html

| No. | Section Name | ID | CSS Class |
|---|---|---|---|
| 01 | Residential Interiors Hero | residential-hero | residential-hero-section |
| 02 | Living Room Interiors | living-room | living-room-section |
| 03 | Bedroom Interiors | bedroom | bedroom-section |
| 04 | Customized Décor Solutions | customized-decor | customized-decor-section |
| 05 | Consultation CTA | residential-consultation | residential-consultation-section |

### D. Office Interiors — office-interiors.html

| No. | Section Name | ID | CSS Class |
|---|---|---|---|
| 01 | Office Interiors Hero | office-hero | office-hero-section |
| 02 | Workspace Planning | workspace-planning | workspace-planning-section |
| 03 | Executive Cabins & Meeting Rooms | executive-cabins | executive-cabins-section |
| 04 | Ergonomic Furniture & Storage | office-furniture | office-furniture-section |
| 05 | Consultation CTA | office-consultation | office-consultation-section |

### E. Customized Décor — customized-decor.html

| No. | Section Name | ID | CSS Class |
|---|---|---|---|
| 01 | Customized Décor Hero | decor-hero | decor-hero-section |
| 02 | Bespoke Furniture | bespoke-furniture | bespoke-furniture-section |
| 03 | Decorative Lighting | decorative-lighting | decorative-lighting-section |
| 04 | Wall Art & Accessories | wall-art-accessories | wall-art-accessories-section |
| 05 | Luxury Furnishings | luxury-furnishings | luxury-furnishings-section |
| 06 | Consultation CTA | decor-consultation | decor-consultation-section |

### F. Our Projects — projects.html

| No. | Section Name | ID | CSS Class |
|---|---|---|---|
| 01 | Our Projects Hero | projects-hero | projects-hero-section |
| 02 | The Greenview Residence | greenview-residence | greenview-residence-section |
| 03 | The Maple Bedroom | maple-bedroom | maple-bedroom-section |
| 04 | Nexora Office Space | nexora-office | nexora-office-section |
| 05 | Design Excellence | project-design-excellence | project-design-excellence-section |
| 06 | Project Consultation CTA | projects-cta | projects-cta-section |

### G. Our Services — services.html

| No. | Section Name | ID | CSS Class |
|---|---|---|---|
| 01 | Services Hero | services-hero | services-hero-section |
| 02 | Our Interior Design Services | service-overview | service-overview-section |
| 03 | Space Planning & Optimization | space-planning | space-planning-section |
| 04 | End-to-End Design Solutions | design-solutions | design-solutions-section |
| 05 | Personalized Design Approach | personalized-design | personalized-design-section |
| 06 | Consultation CTA | services-cta | services-cta-section |

### H. Design Inspirations — inspirations.html

| No. | Section Name | ID | CSS Class |
|---|---|---|---|
| 01 | Inspirations Hero | inspirations-hero | inspirations-hero-section |
| 02 | Living Room Inspirations | living | living-inspirations-section |
| 03 | Kitchen Inspirations | kitchen | kitchen-inspirations-section |
| 04 | Bedroom Inspirations | bedroom | bedroom-inspirations-section |
| 05 | Office Inspirations | office | office-inspirations-section |
| 06 | Consultation CTA | inspirations-cta | inspirations-cta-section |

### I. Privacy Policy — privacy-policy.html

Introductory Heading:

- ID: privacy-hero
- CSS Class: legal-heading

| No. | Section Name | ID | CSS Class |
|---|---|---|---|
| 01 | Information We Collect | information-collection | legal-section |
| 02 | How We Use Your Information | information-usage | legal-section |
| 03 | Cookies & Third-Party Services | cookies-services | legal-section |
| 04 | Data Protection & Your Rights | data-protection | legal-section |
| 05 | Policy Updates & Contact | privacy-contact | legal-section |

### J. Terms & Conditions — terms-and-conditions.html

Introductory Heading:

- ID: terms-heading
- CSS Class: legal-heading

| No. | Section Name | ID | CSS Class |
|---|---|---|---|
| 01 | Website Purpose & Use | website-use | legal-section |
| 02 | Services & Project Information | service-information | legal-section |
| 03 | Enquiries & Consultations | enquiries | legal-section |
| 04 | Pricing & Commercial Transactions | payments | legal-section |
| 05 | Intellectual Property | intellectual-property | legal-section |
| 06 | Privacy & Third-Party Services | privacy-external | legal-section |
| 07 | Website Availability & Reliance | availability | legal-section |
| 08 | Updates & Contact | terms-contact | legal-section |

### K. Sitemap — sitemap.html

Introductory Heading:

- ID: sitemap-heading
- CSS Class: legal-heading

| No. | Section Name | ID | CSS Class |
|---|---|---|---|
| 01 | Main Pages | main-pages | sitemap-group |
| 02 | Interior Design Services | design-services | sitemap-group |
| 03 | Homepage Sections | homepage-sections | sitemap-group |
| 04 | Legal Pages | legal-pages | sitemap-group |

## 20. Navbar and Footer Navigation

### A. Primary Navbar Destinations

| Link | Homepage Destination | Inner-Page Destination |
|---|---|---|
| About Us | #about | index.html#about |
| Services | #services | index.html#services |
| Projects | #projects | index.html#projects |
| Why Choose Us | #why-choose-us | index.html#why-choose-us |
| Our Process | #process | index.html#process |
| Inspirations | #inspirations | index.html#inspirations |
| FAQs | #faqs | Not applicable |
| Explore This Page | Not applicable | Page-specific dropdown |
| Book a Consultation | #contact | index.html#contact |
| Business Logo | index.html | index.html |

The Homepage uses FAQs as its final standard navigation
item.

Inner pages use Explore This Page instead of FAQs.

### B. Footer Service Destinations

| Link | Destination |
|---|---|
| Space Planning | services.html#space-planning |
| Modular Kitchen Design | modular-kitchens.html |
| Living Room Interiors | residential-interiors.html#living-room |
| Bedroom Interiors | residential-interiors.html#bedroom |
| Office Interiors | office-interiors.html |
| Customized Décor | customized-decor.html |

### C. Footer Legal Destinations

| Link | Destination |
|---|---|
| Privacy Policy | privacy-policy.html |
| Terms & Conditions | terms-and-conditions.html |
| Sitemap | sitemap.html |

The active legal page link remains non-clickable.

## 21. Homepage CTA and Cross-Page Destinations

### A. Hero

| Link | Destination |
|---|---|
| Start Your Design Journey | #contact |
| Explore Our Projects | projects.html |

### B. About Us

| Link | Destination |
|---|---|
| Meet the Studio | about.html |
| Residential | residential-interiors.html |
| Workspaces | office-interiors.html |
| Details | customized-decor.html |

### C. Our Services

| Link | Destination |
|---|---|
| Modular Kitchens | modular-kitchens.html |
| Living & Bedroom Interiors | residential-interiors.html |
| Office Interiors | office-interiors.html |
| Customized Décor | customized-decor.html |
| Residential Interiors | residential-interiors.html |
| View All Services | services.html |

### D. Featured Projects

| Link | Destination |
|---|---|
| Explore Our Work | projects.html |
| The Greenview Residence | projects.html#greenview-residence |
| The Maple Bedroom | projects.html#maple-bedroom |
| Nexora Office Space | projects.html#nexora-office |

### E. Why Choose Us

| Link | Destination |
|---|---|
| View Our Services | services.html |

### F. Our Design Process

| Link | Destination |
|---|---|
| Start Your Project | #contact |

### G. Design Inspirations

| Link | Destination |
|---|---|
| Living | inspirations.html#living |
| Kitchen | inspirations.html#kitchen |
| Bedroom | inspirations.html#bedroom |
| Office | inspirations.html#office |
| Explore Inspirations | inspirations.html |

### H. Frequently Asked Questions

| Link | Destination |
|---|---|
| Contact Us | #contact |

### I. Contact / CTA

- Send Enquiry: Functional backend-integrated form.
- Phone: Illustrative demonstration contact information.
- Email: Illustrative demonstration contact information.
- Address: Illustrative demonstration contact information.

### J. Inner-Page Consultation Links

Use index.html#contact for applicable consultation CTAs.

Preserve approved page-specific Hero CTA destinations.

Do not duplicate the Navbar CTA unnecessarily.

## 22. Technologies and Project Structure

### A. Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- SVG
- WebP Images
- Google Apps Script
- Google Sheets
- Google email services
- Markdown Documentation

### B. Principal Project Structure

The following structure documents the principal website
files and asset directories, rather than an exhaustive
filesystem listing.

```text
auraspace-interiors/
|
|-- index.html
|-- about.html
|-- modular-kitchens.html
|-- residential-interiors.html
|-- office-interiors.html
|-- customized-decor.html
|-- projects.html
|-- services.html
|-- inspirations.html
|-- privacy-policy.html
|-- terms-and-conditions.html
|-- sitemap.html
|
|-- assets/
|   |-- css/
|   |   |-- variables.css
|   |   |-- base.css
|   |   |-- layout.css
|   |   |-- header.css
|   |   |-- footer.css
|   |   |-- landing-page.css
|   |   |-- inner-pages.css
|   |   |-- responsive.css
|   |   |
|   |   |-- inner-pages/
|   |       |-- about.css
|   |       |-- modular-kitchens.css
|   |       |-- residential-interiors.css
|   |       |-- office-interiors.css
|   |       |-- customized-decor.css
|   |       |-- projects.css
|   |       |-- services.css
|   |       |-- inspirations.css
|   |       |-- legal.css
|   |
|   |-- js/
|   |   |-- main.js
|   |   |-- landing-page.js
|   |   |-- enquiry.js
|   |
|   |-- images/
|       |-- logo/
|       |   |-- favicon.svg
|       |   |-- business-logo.svg
|       |
|       |-- inner-pages/
|
|-- templates/
|-- sitemap.xml
|-- robots.txt
|-- .gitignore
|-- README.md
|-- PROJECT-DOCUMENTATION.md
```

Preserve additional existing assets and shared components
required by the website.

Filesystem inventory reviewed during the final audit; Git tracking and exhaustive asset-reference verification remain unverified.

## 23. Configuration File Status

### A. HTML Sitemap — sitemap.html

- Development Status: COMPLETED
- Page Inventory: 12 website pages
- Categorized Sitemap Groups: 4
- Navigation Review: COMPLETED
- Indexing Status: development noindex, nofollow; deployed directive not independently confirmed
- Public Canonical URL: deployed metadata not independently confirmed

### B. XML Sitemap — sitemap.xml

- XML Foundation: CREATED
- Public Website Base URL: https://techglowsolutionsindia.github.io/auraspace-interiors/
- URL Population: final deployed XML contents not independently confirmed in this update
- Search Engine Submission: PENDING

The uploaded development XML contained an empty URL set. The live robots.txt references the public XML sitemap; deployed XML contents and search engine submission are not independently confirmed in this update.

Add only confirmed, canonical, indexable public URLs
after deployment configuration is approved.

Do not include templates, private files, anchor fragments,
duplicate URLs or pages designated as noindex.

### C. robots.txt

Historical development-stage configuration:

```text
User-agent: *
Disallow: /
```

Live project-directory robots.txt now contains Allow: / and the public XML sitemap directive. The origin-root robots.txt returns 404; project-directory rules do not govern origin-wide crawling.

robots.txt is a crawler instruction mechanism and
does not provide access control or security protection.

For GitHub Pages project websites, verify the origin-root
robots.txt limitation before relying on project-directory
crawler instructions.

### D. .gitignore

- Existing exclusion rules: PRESERVED
- Reusable template exclusion: ADDED

Required template exclusion:

```text
/templates/
```

This rule applies to untracked template files.

Existing Git tracking status must be verified before
deployment.

Do not exclude required public pages, stylesheets,
scripts or image assets.

### E. PROJECT-DOCUMENTATION.md

- Website Inventory: UPDATED
- Section Architecture: UPDATED
- Navigation Configuration: UPDATED
- Backend Configuration: UPDATED
- Testing Status: UPDATED
- Deployment Status: UPDATED
- Final User Approval: QA APPROVED; final deployment approval pending

## 24. SEO and Metadata Configuration

### A. Development-Stage SEO

- Page-specific titles: IMPLEMENTED
- Page-specific descriptions: IMPLEMENTED
- Favicon references: IMPLEMENTED
- Development robots metadata: IMPLEMENTED
- Open Graph metadata foundations: IMPLEMENTED
- Twitter / X metadata foundations: IMPLEMENTED

### B. Deployment SEO Checklist (historical; see Section 31 for confirmed live results)

- Confirmed public website URL.
- Page-specific canonical URLs.
- Final Open Graph URLs.
- Approved social-sharing image.
- Open Graph image URLs.
- Twitter / X image URLs.
- Final page-specific indexing decisions.
- XML Sitemap URL population.
- Final crawler configuration.
- Appropriate structured data review.

Do not publish fabricated business ratings, reviews,
business registration details or commercial claims.

Do not invent canonical URLs or social-sharing assets.

## 25. Legal and Demonstration Information

AuraSpace Interiors is a demonstration portfolio project.

The website does not represent an operating interior
design business.

The following information is illustrative:

- Business contact information.
- Service descriptions.
- Project examples.
- Interior design imagery.
- Commercial information.

### A. Privacy Policy

The Privacy Policy has been synchronized with the
functional backend.

It documents:

- Enquiry information collection.
- Google Apps Script processing.
- Google Sheets storage.
- Administrator email notifications.
- Customer acknowledgement emails.
- Browser session storage.
- Third-party service involvement.
- Demonstration information restrictions.

### B. Terms & Conditions

The Terms & Conditions page has been synchronized
with the functional backend.

Submitting an enquiry does not create:

- A confirmed booking.
- A service agreement.
- A commercial relationship.
- An obligation to provide interior design services.

No real payments or commercial transactions are accepted.

### C. Outstanding Privacy Arrangements

- Verified privacy contact: NOT ESTABLISHED
- Formal data retention period: NOT ESTABLISHED
- Verified privacy request procedure: NOT ESTABLISHED

Use fictional test information when testing the enquiry
form.

Do not collect confidential or sensitive information.

Do not claim verified legal or regulatory compliance
without appropriate review.

## 26. Reusable Template Protection

The reusable inner-page template must remain available
for local development.

- Preserve the templates directory.
- Preserve the /templates/ Git exclusion.
- Retain development-stage noindex protection.
- Verify that template files are not already tracked.
- Do not include templates in the public website sitemap.
- Do not deploy reusable development templates publicly.
- Do not delete local templates without approval.

## 27. Final Project Status

| Development Area | Status |
|---|---|
| Business Details and Branding | COMPLETED |
| Homepage Development | COMPLETED |
| All 11 Inner Pages | COMPLETED |
| Individual Page Testing | COMPLETED |
| Consolidated Website Testing | COMPLETED |
| Global Footer Integration | COMPLETED |
| Enquiry Form Integration | COMPLETED |
| Google Apps Script Deployment | COMPLETED |
| Google Sheets Integration | COMPLETED |
| Administrator Email Notification | TESTED |
| Customer Acknowledgement Email | TESTED |
| Professional HTML Email Templates | COMPLETED |
| Privacy Policy Synchronization | COMPLETED |
| Terms & Conditions Synchronization | COMPLETED |
| HTML Sitemap | COMPLETED |
| XML Sitemap Foundation | COMPLETED |
| XML Sitemap Public URLs | LIVE CONTENT NOT INDEPENDENTLY CONFIRMED |
| robots.txt Project Configuration | LIVE — origin-root limitation recorded |
| .gitignore Template Exclusion | COMPLETED |
| Project Documentation Revision | COMPLETED |
| Configuration Stage Approval | COMPLETED |
| Complete Website Audit | REVIEWED — LIMITATIONS RECORDED |
| GitHub Website Deployment | LIVE |
| Live Website Verification | TARGETED CHECKS COMPLETED |
| Final Project Backup | PENDING |

Website page development progress: 100%.

Overall project completion remains pending final documentation synchronization, backup verification and final approval.

## 28. Remaining Project Execution Sequence

### Stage 01 — Configuration Approval

Inner Page Master Prompt 07 was completed and approved.

Configuration and documentation consistency was reviewed.

### Stage 02 — Complete Website Audit

Execute:

D:\Master Prompts\02 Inner Page Development Master Prompts\
8 Inner Page Complete Audit & Quality Assurance.txt

Audit results and remaining limitations are recorded in Section 30. Final audit approval was provided.

Resolve verified issues without unnecessarily modifying
approved designs or functionality.

### Stage 03 — GitHub Deployment

Execute Homepage Master Prompt 12 from:

D:\Master Prompts\01 Homepage Development Master Prompts

Confirm the repository and public GitHub Pages URL.

Finalize the deployment-dependent configuration files.

### Stage 04 — Live Website Verification

Verify the deployed website, navigation, responsive
layouts, asset loading and enquiry backend integration.

### Stage 05 — Final Project Backup

Create the final approved project backup after successful
deployment and live website verification.

Update the final documentation with confirmed deployment
and verification information.

## 29. Authoritative Documentation Contract

This document is the authoritative project reference
for AuraSpace Interiors.

Preserve all approved:

- Website pages.
- Section IDs and CSS classes.
- Brand identity.
- Global layout contracts.
- Navigation destinations.
- Backend integration.
- Legal disclosures.
- Configuration protections.

Record only verified implementation and testing results.

Do not mark pending deployment, audit or verification
tasks as completed without supporting evidence.

Any substantial change to the approved website
architecture requires explicit approval and a
corresponding documentation update.

## 30. Final Quality Assurance Report

### A. Audit Scope and Status

- Audit date: 09 December 2026.
- Scope: 12 website pages and 71 content sections.
- Previous confirmed development and backend tests reused.
- Deployment readiness at audit stage: CONDITIONALLY READY.
- Final user approval: APPROVED (audit stage).

### B. Verified Results and Limitations

| Area | Result |
|---|---|
| Project inventory | PASSED — approved page inventory and filesystem structure reviewed |
| HTML semantics | Reviewed; Inspirations hero highlight heading correction completed |
| Navigation and responsive layouts | PASSED — previous consolidated development tests |
| Shared footer and sticky header | Previously verified; targeted visual regression passed |
| Chrome homepage Lighthouse | COMPLETED — local tests only |
| Microsoft Edge | PASSED — homepage, Projects page, cross-page link and Explore This Page navigation |
| 200% browser zoom | PASSED — targeted homepage and Projects visual checks |
| Backend successful submission | PASSED — storage, success state, reset and both email receipts |
| Legal and configuration foundations | Reviewed; deployment-dependent settings pending |
| Comprehensive HTML, CSS and JS validation | UNVERIFIED in full |
| Full manual accessibility and keyboard audit | UNVERIFIED in full |
| Firefox and Safari | UNVERIFIED |
| Complete console, network and asset-reference audit | UNVERIFIED |
| Independent backend edge-case and security audit | UNVERIFIED in full |
| Live website verification | TARGETED CHECKS COMPLETED — see Section 31 |

### C. Homepage Lighthouse Results

| Category | Desktop | Mobile |
|---|---:|---:|
| Performance | 100 | 87 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 66 | 66 |

These are recorded local homepage results, not scores for all pages or the deployed website. The desktop report used a shallow responsive viewport; live representative-viewport performance remains to be verified. Automated accessibility scores do not establish full accessibility compliance.

The SEO report identified intentional indexing restrictions from robots metadata and robots.txt. Other SEO checks were not exhaustively verified. Retain development restrictions until the indexing decision is approved.

### D. Recorded Corrections and Regression

- index.html: responsive srcset and sizes for five homepage hero images; first slide prioritized and remaining slides lazy-loaded.
- assets/images/hero/: ten additional WebP variants at 480 and 768 pixel widths; five original images retained. Other website images were not optimized in this pass.
- inspirations.html and assets/css/inner-pages/inspirations.css: hero highlight headings and matching CSS selector changed from h3 to h2.
- Homepage hero slides verified; tablet visual check passed.
- No further image optimization or redesign proposed at this stage.
- PROJECT-DOCUMENTATION.md: audit status and outstanding checks recorded.

### E. Original Deployment Conditions and Outstanding Tasks (historical checklist)

- Review outstanding audit limitations and obtain explicit approval before proceeding.
- Confirm repository, Git tracking, ignored templates and absence of confidential files or enquiry records.
- Configure GitHub Pages, commit and push approved files, and verify the public HTTPS URL.
- Confirm indexing policy, canonical URLs, social-sharing metadata, XML sitemap and applicable robots rules.
- Verify live navigation, assets, responsive layouts, console/network behaviour, performance and enquiry backend.
- Review unresolved privacy contact, retention and request procedures before collecting real personal information; use fictional test data only.
- Complete final documentation, approved Google Drive backup and backup verification.

No critical blocker was identified in the verified checks. Unverified checks are not passes. This report does not establish full security, accessibility, browser compatibility or production readiness.

### F. Deployment Handoff (historical)

After final audit approval, execute Homepage Master Prompt 12 — GitHub Deployment & Live Website Verification from D:\Master Prompts\01 Homepage Development Master Prompts. Confirm the actual saved filename and required inputs before execution. Do not repeat Homepage Master Prompt 11.


## 31. GitHub Pages Deployment and Live Verification

- Verification date: 09 December 2026.
- Live website: https://techglowsolutionsindia.github.io/auraspace-interiors/
- Deployment: LIVE, as shown in browser screenshots.
- Publishing branch, method and final commit: not independently confirmed in this documentation update.
- Final documentation synchronization and Google Drive backup: PENDING.

### A. Live homepage Lighthouse

| Category | Score |
|---|---:|
| Performance | 90 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 92 |

The screenshot shows the iPad Mini device toolbar, but the Lighthouse audit mode is not confirmed. These scores are for the tested homepage only. The SEO report records a robots.txt fetch timeout. The project-directory robots.txt is accessible and contains Allow: / and a sitemap directive. The origin-root robots.txt returns 404. This is not evidence of a site-wide indexing block. Actual search indexing is not verified.

### B. Live enquiry verification

| Check | Result |
|---|---|
| Valid submission and loading state | PASSED |
| Confirmed success and automatic form reset | PASSED |
| Success message removal | PASSED |
| Google Sheets record creation | PASSED |
| Owner and customer email sending status | Send Accepted |
| Owner and customer inbox receipt | PASSED |
| Submission status | Completed |

Both branded emails showed the same enquiry reference. No personal test records are reproduced here. The spreadsheet timestamp appears to differ from the email IST timestamp; timezone configuration has not been verified. This successful test does not establish comprehensive backend security or edge-case coverage.

### C. Remaining completion requirements

- Confirm any deployment metadata, sitemap contents, repository settings and live checks not evidenced in this update.
- Preserve previously recorded audit limitations.
- Search Console and analytics status: not confirmed.
- Commit and push final documentation, verify synchronization, complete and verify Google Drive backup, and obtain final approval.
