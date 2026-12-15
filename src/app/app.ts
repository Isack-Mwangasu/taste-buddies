import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  event ={
  title: 'Taste Buddies Episode',
  venue: 'Kilimani',
  date : '24 January 2027',
  price : '1500',
  slotsleft : '12'
  };
}