# MR Capital – Jewellery Design & Training

A simple, professional website for **MR Capital**, a jewellery design and training institute.

## Pages

| File | Description |
|------|-------------|
| `index.html` | Home – hero, intro, featured collections, training intro, why us, highlights, contact CTA |
| `about.html` | About Us – vision, mission, expertise, training approach |
| `designs.html` | Jewellery Designs – category galleries with image preview modal |
| `training.html` | Training & Courses – 4 programs, eligibility, benefits, enquiry form |
| `gallery.html` | Gallery – image grid with preview modal |
| `contact.html` | Contact Us – contact form, address, phone, email, map placeholder |

## Structure

```
MR-Capital/
├── index.html
├── about.html
├── designs.html
├── training.html
├── gallery.html
├── contact.html
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   └── script.js
└── images/
    ├── logo/
    ├── jewellery/
    ├── training/
    ├── gallery/
    └── banners/
```

## Features

- Responsive design (mobile, tablet, desktop)
- Sticky header with mobile hamburger navigation
- Image preview modal on Designs and Gallery pages
- JavaScript form validation (training enquiry + contact)
- Smooth scrolling and scroll-to-top button
- Consistent branding across all pages

## Notes

- Forms validate on the client side only — connect a backend or form service (e.g. Formspree) to actually receive enquiries.
- Contact details and the Google Maps embed are placeholders — update them in the HTML files.
- Images currently use royalty-free placeholders from Unsplash. Replace with local files in `images/` when ready.

## Running Locally

Open `index.html` in a browser, or serve the folder:

```powershell
python -m http.server 8000
```

Then visit http://localhost:8000
