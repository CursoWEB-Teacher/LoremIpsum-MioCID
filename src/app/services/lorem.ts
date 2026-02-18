import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, firstValueFrom } from 'rxjs';  

@Injectable({
  providedIn: 'root',
})
export class Lorem {
  private http = inject(HttpClient)
  private readonly ASSET_URL = './assets/79626136.txt'

  async getParagraphs(count: number, startFromBeginning: boolean): Promise<string[]> {
    const text = await firstValueFrom(this.http.get(this.ASSET_URL, {responseType:'text'}))
    let paragraphs = text.split('\n').map(p => p.trim()).filter(p=>p.length>0)

    if(!startFromBeginning) {
      paragraphs = paragraphs.sort(() => Math.random() - 0.5)
    }

    return paragraphs.slice(0, count)
  } 
}
