import { Component, OnInit } from '@angular/core';

interface Noticia {
  titulo: string;
  noticia: string;
  img: string;
}

@Component({
  selector: 'app-punto1',
  templateUrl: './punto1.component.html',
  styleUrls: ['./punto1.component.css']
})
export class Punto1Component implements OnInit {
  noticias: Noticia[] = [
    { titulo: 'Últimas Noticias de Ciencia', noticia: 'Los astrónomos llevan décadas intentando determinar el origen cósmico de los elementos más pesados, como el oro. Ahora, una nueva investigación basada en una señal descubierta en los datos de archivo de una misión espacial podría apuntar a una posible pista: los magnetares, o estrellas de neutrones altamente magnetizadas', img: 'assets/ciencia.jpg' },
    { titulo: 'Deportes: Triunfo Histórico', noticia: 'La Selección Argentina se consagró campeón del mundo al derrotar a Francia por penales luego de que igualaran por 3-3 y así consiguió el tercer título luego de las consagraciones en 1978 y 1986.', img: 'assets/deportes.jpg' },
    { titulo: 'Tecnología: Cyberataque', noticia: 'La red social X de Elon Musk fue afectada por olas de interrupciones este lunes, que el multimillonario afirma fueron debido a un ciberataque con direcciones IP que se originan en Ucrania.', img: 'assets/tecnologia.jpg' },
    { titulo: 'Economia', noticia: 'Durante su participación en el Congreso Económico Argentino ExpoEFI, el ministro de Economía, Luis Caputo, anunció que en las próximas semanas el Gobierno lanzará una medida destinada a fomentar la circulación de dólares en la economía.', img: 'assets/econimia.jpg' }

  ];

  currentIndex = 0;

  constructor() { }

  ngOnInit(): void {
  }

  avanzarNoticia(): void {
    this.currentIndex = (this.currentIndex + 1) % this.noticias.length;
  }

  retrocederNoticia(): void {
    this.currentIndex = (this.currentIndex - 1 + this.noticias.length) % this.noticias.length;
  }
}