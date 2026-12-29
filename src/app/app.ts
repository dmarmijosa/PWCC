import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('PWCC');
  protected readonly version = '1.0.0';

  ngOnInit(): void {
    console.log(`PWCC v${this.version}`);
  }
}
