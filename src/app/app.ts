import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EventCard, EventItem } from './event-card/event-card';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, EventCard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  events: EventItem[] =[
    { title: 'Taste buddies Episode', venue: 'Kilimani', date: '24 January 2027', price:1500 , slotsleft:40},
    { title: 'Dera Night', venue: 'westlands', date: '14 February 2027', price: 2000, slotsleft:25},
    { title: 'Cook-off', venue: 'Karen', date: '6 March 2027', price: 1000, slotsleft: 30},
  ]
}
// data and logic (the class)