import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Lorem } from './services/lorem';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private loremService = inject(Lorem)

  numParagraphs = signal<number>(1)
  startFromBeginning = signal<boolean>(true)
  resultParagraphs = signal<string[]>([])

  async generate() {
    const result = await this.loremService.getParagraphs(
      this.numParagraphs(),
      this.startFromBeginning()
    )
    this.resultParagraphs.set(result)
  }
}
