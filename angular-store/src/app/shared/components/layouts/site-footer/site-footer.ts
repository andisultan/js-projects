import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-site-footer',
  templateUrl: './site-footer.html',
})
export class SiteFooter {
    currentYear = new Date().getFullYear();
}
