import { Component } from '@angular/core';
import { NavbarComponent } from './shared/navbar/navbar.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <div class="main-content">
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [
    `
      .main-content {
        min-height: calc(100vh - 70px);
        background: #f9f9f9;
      }
    `,
  ],
})
export class AppComponent {
  title = 'PixelMarket';
}
