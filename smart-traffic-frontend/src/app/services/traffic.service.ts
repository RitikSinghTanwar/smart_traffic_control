import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Location {
  latitude: number;
  longitude: number;
}

export enum SignalStatus {
  RED = 'RED',
  GREEN = 'GREEN',
  YELLOW = 'YELLOW'
}

export interface TrafficLight {
  id: string;
  name: string;
  location: Location;
  status: SignalStatus;
}

@Injectable({
  providedIn: 'root'
})
export class TrafficService {
  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) { }

  updateAmbulanceLocation(location: Location): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/ambulance/location`, location);
  }

  getAllTrafficLights(): Observable<TrafficLight[]> {
    return this.http.get<TrafficLight[]>(`${this.apiUrl}/traffic-lights`);
  }

  getSignalStatus(): Observable<SignalStatus> {
    return this.http.get<SignalStatus>(`${this.apiUrl}/signal/status`);
  }
}
