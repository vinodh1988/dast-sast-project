import { of } from 'rxjs';
import { TestBed } from '@angular/core/testing';

import { AppComponent } from './app.component';
import { HelloService } from './hello.service';

describe('AppComponent', () => {
  it('renders the backend greeting', async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [{ provide: HelloService, useValue: { getGreeting: () => of('Hello from the test backend') } }]
    }).compileComponents();

    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Hello from the test backend');
  });
});