import { Component, afterNextRender, inject } from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: '<router-outlet />',
})
export class App {
  constructor() {
    const scroller = inject(ViewportScroller);
    // Keep anchor targets clear of the sticky header (3.75rem + breathing room).
    afterNextRender(() => scroller.setOffset([0, 76]));
  }
}
