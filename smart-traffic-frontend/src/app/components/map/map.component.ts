import { Component, OnInit, ElementRef, ViewChild, OnDestroy } from '@angular/core';
import { TrafficService, Location, TrafficLight, SignalStatus } from '../../services/traffic.service';

declare const L: any;

@Component({
  selector: 'app-map',
  standalone: true,
  templateUrl: './map.component.html',
  styleUrls: ['./map.component.css']
})
export class MapComponent implements OnInit, OnDestroy {
  @ViewChild('mapContainer', { static: true }) mapContainer!: ElementRef;

  map: any;
  ambulanceMarker: any;
  trafficLightMarkers: Map<string, any> = new Map();
  routingControl: any;

  isSimulating = false;
  simulationInterval: any;
  currentRouteIndex = 0;
  detailedRoute: Location[] = [];
  trafficLights: TrafficLight[] = [];

  constructor(private trafficService: TrafficService) {}

  ngOnInit() {
    this.initMap();
    this.loadTrafficLights();
  }

  ngOnDestroy() {
    this.stopSimulation();
  }

  initMap() {
    this.map = L.map(this.mapContainer.nativeElement).setView([30.310000, 76.920000], 12);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(this.map);

    const ambulanceIcon = L.icon({
      iconUrl: 'https://imgs.search.brave.com/rPHk9Fud-Z8yzN3251CYePLW2pFhJXDOR7tWEfI873Y/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNDAv/NTAyLzE1My9zbWFs/bC8zZC1pbGx1c3Ry/YXRpb24tYW1idWxh/bmNlLXZlaGljbGUt/cG5nLnBuZw',
      iconSize: [40, 40],
      iconAnchor: [20, 20]
    });

    this.ambulanceMarker = L.marker([30.310000, 76.920000], {
      icon: ambulanceIcon,
      title: 'Ambulance'
    }).addTo(this.map);
  }

  loadTrafficLights() {
    this.trafficService.getAllTrafficLights().subscribe({
      next: (lights) => {
        this.trafficLights = lights;
        this.generateRoadRoute(lights);
        this.updateLightMarkers(lights);
      },
      error: (err) => console.error('Backend not running:', err)
    });
  }

  generateRoadRoute(lights: TrafficLight[]) {
    if (lights.length === 0) return;

    const waypoints = lights.map(light => 
      L.latLng(light.location.latitude, light.location.longitude)
    );

    if (this.routingControl) {
      this.map.removeControl(this.routingControl);
    }

    this.routingControl = L.Routing.control({
      waypoints: waypoints,
      routeWhileDragging: false,
      addWaypoints: false,
      draggableWaypoints: false,
      fitSelectedRoutes: true,
      showAlternatives: false,
      router: L.Routing.osrmv1({
        serviceUrl: 'https://router.project-osrm.org/route/v1'
      }),
      lineOptions: {
        styles: [{ color: '#6FA1EC', weight: 4 }]
      },
      createMarker: () => null,
      show: false
    }).addTo(this.map);

    this.routingControl.on('routesfound', (e: any) => {
      const route = e.routes[0];
      this.detailedRoute = route.coordinates.map((coord: any) => ({
        latitude: coord.lat,
        longitude: coord.lng
      }));
      
      if (this.detailedRoute.length > 0) {
        this.ambulanceMarker.setLatLng([this.detailedRoute[0].latitude, this.detailedRoute[0].longitude]);
      }
    });
  }

  updateLightMarkers(lights: TrafficLight[]) {
    lights.forEach(light => {
      const color = light.status === SignalStatus.GREEN ? '#00FF00' : '#FF0000';
      const size = light.status === SignalStatus.GREEN ? '24px' : '20px';

      if (this.trafficLightMarkers.has(light.id)) {
        const marker = this.trafficLightMarkers.get(light.id);
        const icon = L.divIcon({
          className: 'custom-marker',
          html: `<div style="width:${size};height:${size};border-radius:50%;background:${color};border:3px solid white;box-shadow:0 0 10px ${color};"></div>`,
          iconSize: [parseInt(size), parseInt(size)]
        });
        marker.setIcon(icon);
      } else {
        const icon = L.divIcon({
          className: 'custom-marker',
          html: `<div style="width:${size};height:${size};border-radius:50%;background:${color};border:3px solid white;box-shadow:0 0 10px ${color};"></div>`,
          iconSize: [parseInt(size), parseInt(size)]
        });
        const marker = L.marker([light.location.latitude, light.location.longitude], {
          icon: icon,
          title: light.name
        }).addTo(this.map);
        this.trafficLightMarkers.set(light.id, marker);
      }
    });
  }

  startSimulation() {
    if (this.isSimulating || this.detailedRoute.length === 0) return;
    this.isSimulating = true;
    this.currentRouteIndex = 0;

    this.simulationInterval = setInterval(() => {
      if (this.currentRouteIndex >= this.detailedRoute.length) {
        this.stopSimulation();
        return;
      }

      const currentLocation = this.detailedRoute[this.currentRouteIndex];

      this.ambulanceMarker.setLatLng([currentLocation.latitude, currentLocation.longitude]);
      this.map.setView([currentLocation.latitude, currentLocation.longitude], this.map.getZoom());

      if (this.currentRouteIndex % 5 === 0) {
        this.trafficService.updateAmbulanceLocation(currentLocation).subscribe({
          next: () => {
            this.trafficService.getAllTrafficLights().subscribe({
              next: (lights) => this.updateLightMarkers(lights),
              error: (err) => console.error('Backend error:', err)
            });
          },
          error: (err) => console.error('Backend error:', err)
        });
      }

      this.currentRouteIndex++;
    }, 100);
  }

  stopSimulation() {
    if (this.simulationInterval) {
      clearInterval(this.simulationInterval);
    }
    this.isSimulating = false;
  }
}
