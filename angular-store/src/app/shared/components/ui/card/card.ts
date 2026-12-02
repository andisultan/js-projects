import { Component, input } from '@angular/core';

@Component({
  selector: 'app-card',
  standalone: true,
  styleUrl: './card.css',
  templateUrl: './card.html',
})
export class UICard {
  title = input('');
  subTitle = input('');
  imageUrl = input('');
}
