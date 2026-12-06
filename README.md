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
- `app.js`: vehicle list and category filters, slideshow, mobile navigation, info dialog
- `images/vehicles/`: vehicle photos, one `.jpg` per vehicle (file names listed in `images/vehicles/README.txt`)
- `contact.html`, `contact.js`, `contact.php`: contact page; the form is emailed to the address set at the top of `contact.php`

No build or package installation is required.

## Before launch

Vehicles, rates and locations are illustrative. The enquiry button prepares an on-screen demo response; it does not submit a booking. Connect real inventory, a booking backend and business contact information before accepting reservations. Replace remotely hosted reference photography with licensed business assets. Google Fonts and reference images require internet access.

## Verification

JavaScript syntax checked with `node --check app.js`. Browser checks covered fleet filtering, estimate dialog, location/date search, loaded images, and mobile navigation at approximately 390px width. No horizontal overflow was observed at desktop or mobile sizes.
