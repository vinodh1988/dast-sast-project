import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';

import { HelloService } from './hello.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  message = 'Loading backend response...';
  error = '';

  constructor(private readonly helloService: HelloService) {}

  ngOnInit(): void {
    this.loadMessage();
  }

  reload(): void {
    this.loadMessage();
  }

  private loadMessage(): void {
    this.message = 'Loading backend response...';
    this.error = '';

    this.helloService.getGreeting().subscribe({
      next: (value) => {
        this.message = value;
      },
      error: () => {
        this.message = '';
        this.error = 'Backend service is not reachable.';
      }
    });
  }
}