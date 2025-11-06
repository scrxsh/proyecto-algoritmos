import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';

@Injectable({
  providedIn: 'root',
})
export class Api {
  
  private http = inject(HttpClient);
  private baseUrl = 'http://127.0.0.1:8000/api/cedula';

  buscarCedula(numero: string) {
    return this.http.get<{ cedula: string; [key: string]: any }>(`${this.baseUrl}/${numero}/`);
  }

}
