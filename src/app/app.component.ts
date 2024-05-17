import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  constructor(
    // @Inject(Window)
    // private window: Window,
    router: Router
  ) {
    async function gtag(arg0: any, arg1: any, arg3: any) {}

    const navEndEvents = router.events.pipe(
      filter((event) => event instanceof NavigationEnd))
      navEndEvents.subscribe(async (event: NavigationEnd | any) => {
        await gtag('config', 'G-9D2BSL5DVR', {
          page_path: event.urlAfterRedirects
      })
    })
  }

  onActivate(_event: any) {
    window.scrollTo(0, 0)
  }

}
