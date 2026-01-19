# Smart Emergency Traffic Control System

## Project Structure
```
Smart Traffic Control/
├── smart-traffic-backend/    # Spring Boot backend
└── smart-traffic-frontend/   # Angular frontend
```

## Backend Setup (Spring Boot)

### Prerequisites
- Java 17 or higher
- Maven

### Steps
1. Navigate to backend directory:
   ```bash
   cd "smart-traffic-backend"
   ```

2. Run the application:
   ```bash
   mvn spring-boot:run
   ```

Backend will start on `http://localhost:8080`

## Frontend Setup (Angular)

### Prerequisites
- Node.js 18+ and npm
- Angular CLI 19+

### Steps
1. Navigate to frontend directory:
   ```bash
   cd "smart-traffic-frontend"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Update Google Maps API Key in `src/index.html`:
   - Replace `YOUR_API_KEY` with your actual Google Maps API key

4. Start the development server:
   ```bash
   ng serve
   ```

Frontend will start on `http://localhost:4200`

## How It Works

1. The frontend displays a Google Map with traffic lights
2. Click "Start Ambulance Simulation" to simulate an ambulance moving
3. Traffic lights automatically turn GREEN when the ambulance approaches
4. Traffic lights turn RED when the ambulance moves away
5. The backend manages traffic light states based on ambulance proximity

## API Endpoints

- `POST /api/ambulance/location` - Update ambulance location
- `GET /api/traffic-lights` - Get all traffic lights with current status
