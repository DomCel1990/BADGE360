import { Component, Input } from '@angular/core';
import { ResultDataElement } from '../../models/result-response.model';
import { CurrencyPipe, PercentPipe, NgStyle } from '@angular/common';

@Component({
  selector: 'app-card',
  imports: [CurrencyPipe, PercentPipe, NgStyle],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {

  @Input({required: true}) resultDataElement!: ResultDataElement;

}
