import { Component, input } from '@angular/core';

export interface EventItem {
  title: string;
  venue: string;
  date : string;
  price : number;
  slotsleft : number;
}

@Component({
  selector: 'app-event-card',
  imports: [],
  templateUrl: './event-card.html',
  styleUrl: './event-card.css',
})

export class EventCard {
  event = input.required<EventItem>();
}
