THERA BEAUTY GLOW — Portfolio demo website

HOW TO OPEN
1. Extract the ZIP file.
2. Open the extracted "thera-beauty-glow" folder in Visual Studio Code.
3. Open index.html with Live Server, or open index.html directly in a browser.

PROJECT STRUCTURE
- index.html       Page content and structure
- css/style.css    Layout, colors, typography, responsive styling
- js/script.js     Navigation, animations, gallery lightbox, booking form
- assets/images/   Folder reserved for locally supplied images

IMPORTANT DEMO NOTES
- This is a fictional clinic portfolio demo.
- Images load from Unsplash, so an internet connection is needed.
- The WhatsApp number is intentionally a placeholder in js/script.js:
  const WHATSAPP_NUMBER = "628XXXXXXXXXX";
  Replace it with a real clinic number (digits only) before testing the WhatsApp handoff.
- No reservation is stored in a database. The form previews the request and opens WhatsApp;
  the visitor must manually send the message and wait for clinic confirmation.
- Testimonials are illustrative demo content, not real customer reviews.
