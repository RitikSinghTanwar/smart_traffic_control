# Smart Emergency Traffic Control System - Backend Requirements

## Project Overview
This is a real-time emergency vehicle traffic management system. When an ambulance is moving, traffic lights automatically turn GREEN when the ambulance approaches (within 300-500m) and turn RED after it passes.

## Your Backend Responsibilities

### 1. Traffic Light Management
You need to maintain a list of traffic lights with these properties:
- **id**: Unique identifier (String)
- **name**: Display name (e.g., "Traffic Light 1")
- **location**: Object with `latitude` and `longitude` (double)
- **status**: Enum - RED, GREEN, or YELLOW

### 2. Required API Endpoints

#### GET /api/traffic-lights
- Returns: List of all traffic lights with current status
- Response format:
```json
[
  {
    "id": "1",
    "name": "Traffic Light 1",
    "location": {
      "latitude": 30.271591,
      "longitude": 77.048158
    },
    "status": "RED"
  }
]
```

#### POST /api/ambulance/location
- Receives: Current ambulance location
- Request body:
```json
{
  "latitude": 30.271591,
  "longitude": 77.048158
}
```
- Action: Calculate distance from ambulance to each traffic light using Haversine formula
- Logic: 
  - If distance <= 500 meters → Set traffic light status to GREEN
  - If distance > 500 meters → Set traffic light status to RED

### 3. Distance Calculation
Use Haversine formula to calculate distance in meters between two GPS coordinates:
```java
private double calculateDistance(Location loc1, Location loc2) {
    final int R = 6371; // Earth radius in km
    double latDistance = Math.toRadians(loc2.getLatitude() - loc1.getLatitude());
    double lonDistance = Math.toRadians(loc2.getLongitude() - loc1.getLongitude());
    double a = Math.sin(latDistance / 2) * Math.sin(latDistance / 2)
            + Math.cos(Math.toRadians(loc1.getLatitude())) 
            * Math.cos(Math.toRadians(loc2.getLatitude()))
            * Math.sin(lonDistance / 2) * Math.sin(lonDistance / 2);
    double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c * 1000; // convert to meters
}
```

### 4. CORS Configuration
Enable CORS for frontend running on `http://localhost:4200`:
```java
@CrossOrigin(origins = "http://localhost:4200")
```

### 5. Current Traffic Light Coordinates
Initialize your backend with these 10 traffic lights:
```java
addLight("1", "Traffic Light 1", 30.271591, 77.048158);
addLight("2", "Traffic Light 2", 30.283862, 77.011309);
addLight("3", "Traffic Light 3", 30.291569, 76.992308);
addLight("4", "Traffic Light 4", 30.300504, 76.968724);
addLight("5", "Traffic Light 5", 30.309300, 76.945782);
addLight("6", "Traffic Light 6", 30.322277, 76.915564);
addLight("7", "Traffic Light 7", 30.338161, 76.859195);
addLight("8", "Traffic Light 8", 30.343690, 76.842566);
addLight("9", "Traffic Light 9", 30.357726, 76.801523);
addLight("10", "Traffic Light 10", 30.384731, 76.786134);
```

## How Frontend Works (For Your Understanding)

1. **On Page Load**: Frontend calls `GET /api/traffic-lights` to fetch all traffic lights and display them as RED circles on the map

2. **Route Generation**: Frontend uses Leaflet Routing Machine to generate a road-based route connecting all traffic lights in order

3. **Simulation Start**: When user clicks "Start Ambulance Simulation":
   - Ambulance moves smoothly along the generated road route
   - Every 500ms (every 5 route points), frontend sends current ambulance location to `POST /api/ambulance/location`
   - Frontend immediately calls `GET /api/traffic-lights` to get updated statuses
   - Traffic lights on map update color based on status (GREEN or RED)

4. **Visual Feedback**:
   - RED traffic lights: 20px circles with red glow
   - GREEN traffic lights: 24px circles with green glow (larger and brighter)
   - Ambulance: Custom icon image moving along blue route line

## Expected Behavior

- **Before ambulance approaches**: All traffic lights are RED
- **When ambulance is within 500m**: Traffic light turns GREEN
- **After ambulance passes (>500m away)**: Traffic light turns back to RED
- **Real-time updates**: Frontend polls every 500ms during simulation

## Technical Stack
- **Backend**: Spring Boot (Java 17+)
- **Frontend**: Angular 19 + Leaflet Maps
- **Communication**: REST API (JSON)
- **Port**: Backend runs on `localhost:8080`

## Testing
1. Start your backend: `mvn spring-boot:run`
2. Verify endpoint: Open `http://localhost:8080/api/traffic-lights` in browser
3. Should see JSON array of 10 traffic lights with status "RED"
4. Frontend will connect automatically when running on `localhost:4200`

## Key Points
- Distance threshold: 500 meters (adjustable via `thresholdDistanceMeters` variable)
- All traffic lights start as RED
- Only turn GREEN when ambulance is nearby
- Automatically reset to RED when ambulance moves away
- Use Haversine formula for accurate GPS distance calculation
