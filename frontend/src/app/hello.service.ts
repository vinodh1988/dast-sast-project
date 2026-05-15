import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

interface HelloResponse {
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class HelloService {
  constructor(private readonly httpClient: HttpClient) {}

  getGreeting(): Observable<string> {
    return this.httpClient.get<HelloResponse>('/api/hello').pipe(map((response) => response.message));
  }
}