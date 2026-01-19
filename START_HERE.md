# START HERE - Complete Setup Instructions

## Current Errors:
❌ InvalidKeyMapError - Need real Google Maps API key
❌ Backend not running - Need to start Spring Boot server

## Step-by-Step Fix:

### Step 1: Get Google Maps API Key (5 minutes)
1. Go to: https://console.cloud.google.com/
2. Create a new project or select existing
3. Enable "Maps JavaScript API"
4. Go to Credentials → Create Credentials → API Key
5. Copy your API key (looks like: AIzaSyBxxxxxxxxxxxxxxxxxxxxxxxx)

### Step 2: Update Frontend with API Key
Open: `smart-traffic-frontend/src/index.html`
Replace line 8:
```html
<!-- BEFORE -->
<script async defer src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&loading=async&libraries=marker"></script>

<!-- AFTER -->
<script async defer src="https://maps.googleapis.com/maps/api/js?key=AIzaSyBxxxxxxxxxxxxxxxxxxxxxxxx&loading=async&libraries=marker"></script>
```

### Step 3: Start Backend (Terminal 1)
```bash
cd "c:\Users\ritik\Downloads\Smart Traffic Control\smart-traffic-backend"
mvn spring-boot:run
```
Wait for: "Started SmartTrafficApplication in X seconds"

### Step 4: Start Frontend (Terminal 2)
```bash
cd "c:\Users\ritik\Downloads\Smart Traffic Control\smart-traffic-frontend"
npm install
ng serve
```

### Step 5: Open Browser
Navigate to: http://localhost:4200

## Verify Backend is Working:
Open in browser: http://localhost:8080/api/traffic-lights
Should see JSON like:
```json
[
  {"id":"1","name":"Signal 1","location":{"latitude":12.968,"longitude":77.5946},"status":"RED"},
  ...
]
```

## If Backend Fails to Start:
- Ensure Java 17+ is installed: `java -version`
- Ensure Maven is installed: `mvn -version`
