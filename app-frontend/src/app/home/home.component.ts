import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <div style="padding: 20px;">
      <h2>Home Component (Public)</h2>
      <p>This is a public page. Anyone can see it.</p>
    </div>
  `
})
export class HomeComponent {}
