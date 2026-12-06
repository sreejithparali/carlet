# Carlet

A responsive, buildless car rental website inspired by the Novaride slideshow reference.

## Run locally

Start Apache from XAMPP and open http://localhost/carlet/.

Alternatively, from this directory run:

```powershell
C:/xampp/php/php.exe -S 127.0.0.1:8085
```

Then open http://127.0.0.1:8085/.

## Files

- `index.html`: page content and structure
- `style.css`: responsive design
- `app.js`: home page slideshow, mobile navigation, info dialog
- `about.html`, `site.js`: About us page
- `vehicles.html`, `vehicles.js`: vehicles page; the vehicle list and category filters are at the top of `vehicles.js`
- `images/vehicles/`: vehicle photos, one `.jpg` per vehicle (file names listed in `images/vehicles/README.txt`)
- `contact.html`, `contact.js`, `contact.php`, `contact-config.php`: contact page; recipients and Hostinger SMTP settings are in `contact-config.php`

No build or package installation is required.

## Before launch

Vehicles, rates and locations are illustrative. The enquiry button prepares an on-screen demo response; it does not submit a booking. Connect real inventory, a booking backend and business contact information before accepting reservations. Replace remotely hosted reference photography with licensed business assets. Google Fonts and reference images require internet access.

## Verification

JavaScript syntax checked with `node --check app.js`. Browser checks covered fleet filtering, estimate dialog, location/date search, loaded images, and mobile navigation at approximately 390px width. No horizontal overflow was observed at desktop or mobile sizes.
