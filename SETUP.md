# Quick Fix Guide

## Errors Fixed:
✅ Google Maps marker position format
✅ Async loading for Google Maps API
✅ Error handling for backend connection

## To Resolve Remaining Issues:

### 1. Get Google Maps API Key
- Go to: https://console.cloud.google.com/google/maps-apis
- Create a project and enable "Maps JavaScript API"
- Create credentials (API Key)
- Copy your API key

### 2. Update API Key
Replace `YOUR_API_KEY` in `smart-traffic-frontend/src/index.html` with your actual key:
```html
<script async defer src="https://maps.googleapis.com/maps/api/js?key=YOUR_ACTUAL_KEY&loading=async"></script>
```

### 3. Start Backend
```bash
cd smart-traffic-backend
mvn spring-boot:run
```
Wait for: "Started SmartTrafficApplication"

### 4. Start Frontend
```bash
cd smart-traffic-frontend
npm install
ng serve
```

### 5. Open Browser
Navigate to: http://localhost:4200

## Verify Backend is Running:
Test in browser: http://localhost:8080/api/traffic-lights
Should return JSON array of traffic lights.
