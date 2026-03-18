import { Component } from '@angular/core';

@Component({
  selector: 'app-protected',
  standalone: true,
  imports: [],
  template: `
    <div style="padding: 20px; border: 2px solid green; border-radius: 8px;">
      <h2>Protected Component</h2>
      <p>This content is only visible if the user is authenticated via Guard.</p>
    </div>
  `,
  styles: ``
})
export class ProtectedComponent {}
