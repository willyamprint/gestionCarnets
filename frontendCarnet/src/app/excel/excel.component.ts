import { Component, Input } from '@angular/core';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

@Component({
  selector: 'app-excel',
  standalone: true,
  templateUrl: './excel.component.html',
  styleUrl: './excel.component.css'
})
export class ExcelComponent {
  @Input() datos: any[] = [];

  exportarExcel(): void {
    if (!this.datos.length) return;

    const data = this.datos.map(carnet => ({
      Documento: carnet.titular?.documento || '',
      Nombre: carnet.titular?.nombre || '',
      Apellido: carnet.titular?.apellido || '',
      Cargo: carnet.titular?.cargo || '',
      Campus: carnet.titular?.campus_programa?.campus?.nombre || '',
      Programa: carnet.titular?.campus_programa?.programa?.nombre || '',
      Estado: carnet.estado || '',
      Razon: carnet.razon || '',
      'N° Impresiones': carnet.nImpreso || '',
      Semestre: carnet.semestre || '',
      'Última entrega': carnet.ultimaFechaEntrega || ''
    }));

    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(data);
    const colWidths = Object.keys(data[0]).map(key => ({
      wch: Math.max(key.length, ...data.map(row => String().length)) + 2
    }));
    ws['!cols'] = colWidths;

    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Carnets');

    const excelBuffer: any = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    const blob: Blob = new Blob([excelBuffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    });
    saveAs(blob, `Carnets_${new Date().toISOString().split('T')[0]}.xlsx`);
  }
}
