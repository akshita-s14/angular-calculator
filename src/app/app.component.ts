import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  imports: [FormsModule]
})
export class AppComponent {
  display: string = '0';
  buttons: string[] = ['7', '8', '9', '4', '5', '6', '1', '2', '3', '0', '.', 'C', '='];

  pressButton(btn: string): void {
    if (btn === 'C') {
      this.display = '0';
    } else if (btn === '=') {
      this.calculate();
    } else {
      this.display += btn;
    }
  }

  calculate(): void {
    this.display = eval(this.display).toString();
  }

  clear(): void {
    this.display = '0';
  }
}
