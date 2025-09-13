import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));


//   <!-- Button -->
// <button class="btn btn-primary" (click)="showModal = true">Manage Availability</button>

// <!-- Modal -->
// <div class="modal-backdrop" *ngIf="showModal">
//   <div class="modal-content">
//     <!-- Your form here -->
//     <button (click)="showModal = false">Close</button>
//   </div>
// </div>
