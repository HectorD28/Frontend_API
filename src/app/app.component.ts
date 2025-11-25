import { Component } from '@angular/core';
import { ApiService } from './api.service';
import * as XLSX from 'xlsx';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Frontend';
  resultados: any[] = [];
  isLoading = false;
  errorMensaje: string | null = null;

  constructor(private apiService: ApiService) {}

  /**
   * Se ejecuta cuando el usuario selecciona un archivo.
   * @param event El evento del input de tipo file.
   */
  onFileSelect(event: any): void {
    const file: File = event.target.files[0];

    if (file) {
      this.isLoading = true;
      this.resultados = [];
      this.errorMensaje = null;

      this.apiService.enviarExcel(file).subscribe({
        next: (data) => {
          this.resultados = data;
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Error al subir el archivo:', err);
          this.errorMensaje = 'Ocurrió un error al procesar el archivo. Revisa la consola para más detalles.';
          this.isLoading = false;
        }
      });
    }
  }

  /**
   * Exporta los datos de la tabla a un nuevo archivo Excel.
   */
  exportarExcel(): void {
    if (this.resultados.length === 0) {
      return;
    }

    // Crear una hoja de cálculo a partir del array de resultados.
    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(this.resultados);

    // Crear un nuevo libro de trabajo.
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Resultados');

    // Escribir y descargar el archivo.
    XLSX.writeFile(wb, 'Consolidado_Primas.xlsx');
  }
}
