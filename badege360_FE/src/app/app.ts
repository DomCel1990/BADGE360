import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Leftmenu } from '../badege_app/components/leftmenu/leftmenu';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Leftmenu],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
