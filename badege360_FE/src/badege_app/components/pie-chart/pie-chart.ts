import {
  Component,
  ElementRef,
  inject,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
  ViewEncapsulation,
} from '@angular/core';
import * as d3 from 'd3';
import * as d3TipModule from 'd3-tip';
const d3Tip = (d3TipModule as any).default || d3TipModule;

import { IPieConfig, IPieData, IPieDataElement } from '../../models/pie-chart.model';
import { DATA_PIE_CONFIG } from '../../constants/pie-chart.constant';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-pie-chart',
  standalone: true,
  imports: [],
  providers: [CurrencyPipe],
  templateUrl: './pie-chart.html',
  styleUrl: './pie-chart.css',
  encapsulation: ViewEncapsulation.None,
})
export class PieChart implements OnInit, OnChanges {
 @Input({ required: true }) pieData: IPieData;

  private elementRef = inject(ElementRef);
  private currencyPipe = inject(CurrencyPipe);

  dataPieConfig: IPieConfig = DATA_PIE_CONFIG;
  host: any;
  svg: any;
  dimensions: DOMRect;
  innerWidth: number;
  innerHeight: number;
  radius: number;
  innerRadius = 0;
  dataContainer: any;
  legendContainer: any;
  title: any;
  pie: any;
  arc: any;
  arcTween: any;
  colors: any;
  tooltip: any;
  totalEntry: any;
  totalExit: any;

  constructor() {
    this.host = d3.select(this.elementRef.nativeElement);
  }

  get idElement() {
    return this.pieData.data.map((data) => data.id as string);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!this.svg) {
      return;
    }
    this.updateChart();
  }

  ngOnInit(): void {
    this.svg = this.host.select('svg');

    this.setDimensions();
    this.setElements();
    this.updateChart();
  }

  setDimensions() {
    this.dimensions = this.svg
      .node() // restituisce il nodo DOM reale
      .getBoundingClientRect(); // restituisce dimensioni e posizioni di un elemento relativo alla finestra vbisibile del browser

    this.innerWidth =
      this.dimensions.width -
      this.dataPieConfig.margins.left -
      this.dataPieConfig.margins.right;
    this.innerHeight =
      this.dimensions.height -
      this.dataPieConfig.margins.top -
      this.dataPieConfig.margins.bottom;

    this.radius = 0.5 * Math.min(this.innerWidth, this.innerHeight);
    this.innerRadius = this.dataPieConfig.innerRadiusCoef * this.radius;

    this.svg.attr('viewBox', [
      0,
      0,
      this.dimensions.width - 50,
      this.dimensions.height,
    ]); // riga importante per rendere il grafico responsive
  }

  setElements() {
    this.dataContainer = this.svg
      .append('g')
      .attr('class', 'dataContainer')
      .attr(
        'transform',
        `translate(${
          this.dataPieConfig.margins.left + 0.5 * this.innerWidth - 30
        }, ${this.dataPieConfig.margins.top + 0.5 * this.innerHeight})`
      );

    this.title = this.svg
      .append('g')
      .attr('class', 'titleContainer')
      .attr(
        'transform',
        `translate(${0.5 * this.dimensions.width - 30}, ${
          0.5 * this.dataPieConfig.margins.top
        })`
      )
      .append('text')
      .attr('class', 'title')
      .style('text-anchor', 'middle')
      .style('font-weight', 'bold')
      .style('fill', '#FACC15')
      .style('font-size', '12px');

    this.totalEntry = this.svg
      .append('g')
      .attr('class', 'totalEntry')
      .attr(
        'transform',
        `translate(${0.5 * this.dimensions.width - 30}, ${
          0.5 * this.dataPieConfig.margins.top + 72
        })`
      )
      .append('text')
      .attr('class', 'title')
      .style('text-anchor', 'middle')
      .style('font-size', '12px');

    // Tooltip
    this.tooltip = d3Tip()
      .attr('class', 'd3-tip')

      .html((event, d) => {
        return `
      <strong>ID:</strong> <span style='color:white; font-weight: bold;'>${d.data.id}</span><br>
      <strong>Value:</strong> <span style='color:white; font-weight: bold;'>${d.data.value}</span>
    `;
      });

    this.dataContainer.call(this.tooltip);
  }

  setParams() {
    //arc generator
    this.arc = d3
      .arc() // richiamo il metodo per disegnare le varie fette
      .innerRadius(this.innerRadius) // setto area vuota
      .outerRadius(this.radius) // imposta la dimensione del raggio del grafico
      .cornerRadius(this.dataPieConfig.arcs.radius) // definisco angoli arrotondati agli archi
      .padAngle(this.dataPieConfig.arcs.padAngle); // definisco lo spazio tra le fette

    // pie generator
    this.pie = d3  
      .pie<IPieDataElement>() // prendo un array di dati e lo trasformo in angoli
      .value((d) => d.value) // estraggo il vaslore numerico da ogni dato
      .sort((a, b) => d3.ascending(a.id, b.id)); // ordino in modo crescente

    // color scale

    const modernColors = [
      // Blu trasparenti
      'rgba(41, 128, 185, 0.7)', // blu scuro
      'rgba(52, 152, 219, 0.7)', // blu medio
      'rgba(93, 173, 226, 0.7)', // azzurro chiaro
      'rgba(70, 130, 180, 0.7)', // steel blue
      'rgba(30, 144, 255, 0.7)', // dodger blue

      // Gialli trasparenti
      'rgba(255, 223, 93, 0.7)', // giallo senape chiaro
      'rgba(255, 215, 0, 0.7)', // oro
      'rgba(255, 239, 148, 0.7)', // giallo pastello chiaro
      'rgba(255, 243, 205, 0.7)', // giallo crema
      'rgba(255, 250, 205, 0.7)', // lemon chiffon

      // Grigi trasparenti
      'rgba(169, 169, 169, 0.7)', // dark gray
      'rgba(192, 192, 192, 0.7)', // silver
      'rgba(211, 211, 211, 0.7)', // light gray

      // Nero trasparente
      'rgba(0, 0, 0, 0.5)', // nero semi-trasparente
      'rgba(0, 0, 0, 0.7)', // nero più scuro trasparente
    ];
    this.colors = d3
      .scaleOrdinal(modernColors) // creo scala di colori predefiniti
      .domain(this.idElement); // il dominio della scala colori è il mio id

    const chart = this;

    this.arcTween = function (d) {
      // funzione per animare il grafico da uno stato precedente a uno nuovo
      const current = d;
      const previous = this._previous;
      const interpolate = d3.interpolate(previous, current);
      this._previous = current;
      return function (t) {
        return chart.arc(interpolate(t));
      };
    };
  }

  setLabels() {
    this.title.text(this.pieData.title);

    const value = this.pieData.data.filter(data => data.id !== 'SALARY').reduce((a, b) => a + b.value, 0);
    const currencyValue = this.currencyPipe.transform(value, 'EUR')
    this.totalEntry.text(currencyValue);
  }

  draw() {
    // arco "ingrandito" per hover
    const arcHover = d3
      .arc()
      .innerRadius(this.innerRadius)
      .outerRadius(this.radius + 15)
      .cornerRadius(this.dataPieConfig.arcs.radius)
      .padAngle(this.dataPieConfig.arcs.padAngle);

    const pieData = this.pie(this.pieData.data.filter(data => data.id !== 'SALARY'));

    // JOIN: associa dati alle fette
    const paths = this.dataContainer
      .selectAll('path')
      .data(pieData, (d: any) => d.data.id); // chiave di associazione: ID

    // EXIT: rimuove le fette obsolete
    paths
      .exit()
      .transition()
      .duration(500)
      .attrTween('d', function (d) {
        const interpolate = d3.interpolate(this._current, {
          startAngle: 0,
          endAngle: 0,
        });
        return function (t) {
          return (d3.arc().innerRadius(0).outerRadius(0) as any)(interpolate(t));
        };
      })
      .remove();

    // UPDATE: aggiorna le fette esistenti
    paths
      .transition()
      .duration(750)
      .attrTween('d', this.arcTween)
      .attr('fill', (d: any) => this.colors(d.data.id));

    // ENTER: aggiunge nuove fette
    paths
      .enter()
      .append('path')
      .each(function (d) {
        this._previous = { startAngle: 0, endAngle: 0 }; // stato iniziale per l’animazione
      })
      .attr('fill', (d: any) => this.colors(d.data.id))
      .on('mouseover', this.tooltip.show)
      .on('mouseout', this.tooltip.hide)
      .transition()
      .duration(750)
      .attrTween('d', this.arcTween);
  }

  updateChart() {
    this.setParams();
    this.setLabels();
    this.draw();
  }
}