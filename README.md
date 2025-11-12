# Coffee Brew — PWA
Simple, installable web app that tells you:
- Water mark on the carafe (numbers printed on the pot)
- Heaping scoops of ground coffee

## Rules
- Total cups = People + 0.5 if Dr. Nick is drinking
- Water mark = Total cups × 2 (1 cup→2, 2 cups→4, 3 cups→6 ...)
- Heaping scoops = People + 1

## Run locally
You must serve over HTTP(S) (file:// won't register a service worker).
- Quick Python server: `python -m http.server 8000` then open http://localhost:8000
- Or drag the folder into Netlify/Vercel/GitHub Pages for HTTPS hosting.

## iPhone install
1) Open the hosted URL in Safari.
2) Share → Add to Home Screen.
3) Launch from the home screen; it works offline.
