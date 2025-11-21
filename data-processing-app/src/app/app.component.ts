import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

interface DataItem {
  idOrden: string;
  idGrupo: string;
  idNivel: string;
  idIdentificador: string;
  descripcion: string;
  idTipoCuenta: string;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  template: `
    <h1>Welcome to {{ title() }}!</h1>

    <h2>Menores (idNivel 1, 2, 3)</h2>
    <ul>
      <li *ngFor="let item of menores">
        {{ item.idNivel }} - {{ item.descripcion }}
      </li>
    </ul>

    <h2>Mayores (idNivel 4, 5)</h2>
    <ul>
      <li *ngFor="let item of mayores">
        {{ item.idNivel }} - {{ item.descripcion }}
      </li>
    </ul>

    <router-outlet />
  `,
  styles: [],
  standalone: true
})
export class AppComponent implements OnInit {
  protected readonly title = signal('data-processing-app');

  rawData: DataItem[] = [
    { "idOrden": "2", "idGrupo": "1", "idNivel": "2", "idIdentificador": "239392", "descripcion": "TERRITORIO METRO NORTE", "idTipoCuenta": "0" },
    { "idOrden": "3", "idGrupo": "1", "idNivel": "3", "idIdentificador": "239393", "descripcion": "SANTA FE", "idTipoCuenta": "0" },
    { "idOrden": "4", "idGrupo": "1", "idNivel": "4", "idIdentificador": "239394", "descripcion": "ZONA OCCIDENTE", "idTipoCuenta": "0" },
    { "idOrden": "5", "idGrupo": "1", "idNivel": "5", "idIdentificador": "239395", "descripcion": "BAJIO", "idTipoCuenta": "0" },
    { "idOrden": "6", "idGrupo": "1", "idNivel": "6", "idIdentificador": "239396", "descripcion": "METRO SUR", "idTipoCuenta": "0" },
    { "idOrden": "7", "idGrupo": "2", "idNivel": "7", "idIdentificador": "239397", "descripcion": "NOROESTE", "idTipoCuenta": "0" },
    { "idOrden": "8", "idGrupo": "2", "idNivel": "8", "idIdentificador": "239398", "descripcion": "SURESTE", "idTipoCuenta": "0" },
    { "idOrden": "9", "idGrupo": "2", "idNivel": "9", "idIdentificador": "239399", "descripcion": "CENTRO", "idTipoCuenta": "0" },
    { "idOrden": "10", "idGrupo": "2", "idNivel": "10", "idIdentificador": "239400", "descripcion": "NORESTE", "idTipoCuenta": "0" },
    { "idOrden": "11", "idGrupo": "2", "idNivel": "11", "idIdentificador": "239401", "descripcion": "PENINSULA", "idTipoCuenta": "0" },
    { "idOrden": "12", "idGrupo": "2", "idNivel": "12", "idIdentificador": "239402", "descripcion": "OCCIDENTE", "idTipoCuenta": "0" }
  ];

  processedData: DataItem[] = [];
  menores: DataItem[] = [];
  mayores: DataItem[] = [];

  ngOnInit() {
    this.processedData = this.rawData.map((item, index) => ({
      ...item,
      idNivel: (index + 1).toString(),
      descripcion: item.descripcion.split(' ')[0]
    }));

    this.menores = this.processedData.filter(item => {
        const idNivel = parseInt(item.idNivel, 10);
        return idNivel >= 1 && idNivel <= 3;
    });

    this.mayores = this.processedData.filter(item => {
        const idNivel = parseInt(item.idNivel, 10);
        return idNivel >= 4 && idNivel <= 5;
    });
  }
}
