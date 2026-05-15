import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { HelloService } from './hello.service';

describe('HelloService', () => {
  let helloService: HelloService;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]
    });

    helloService = TestBed.inject(HelloService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('maps the backend response to a greeting string', () => {
    let receivedGreeting = '';

    helloService.getGreeting().subscribe((greeting) => {
      receivedGreeting = greeting;
    });

    const request = httpTestingController.expectOne('/api/hello');
    request.flush({ message: 'Hello from Java backend' });

    expect(receivedGreeting).toBe('Hello from Java backend');
  });
});