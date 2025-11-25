import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'https://localhost:7259/api/Primas'

  constructor(private http: HttpClient) { }

  /**
   * Envía un archivo Excel al endpoint /Subir del backend.
   * @param archivo El objeto File seleccionado por el usuario.
   * @returns Un Observable que emite la respuesta del servidor (un array de resultados).
   */
  enviarExcel(archivo: File): Observable<any[]> {
    // FormData es necesario para empaquetar y enviar archivos en una petición HTTP.
    const formData = new FormData();
    
    // La clave 'file' debe coincidir con el nombre del parámetro IFormFile en tu controlador de ASP.NET Core.
    formData.append('file', archivo, archivo.name);

    // Realiza la petición POST a la URL completa: https://localhost:7259/api/Primas/Subir
    return this.http.post<any[]>(`${this.apiUrl}/Subir`, formData);
  }


}
