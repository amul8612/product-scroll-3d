import { Component, signal } from '@angular/core';
import { ProductLanding } from './components/product-landing/product-landing';

@Component({
  selector: 'app-root',
  imports: [ProductLanding],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('product-scroll-3d');
}
