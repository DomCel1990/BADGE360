import { Component, ElementRef, inject, Input, SimpleChanges } from '@angular/core';
import * as d3 from 'd3';

@Component({
  selector: 'app-barchart',
  imports: [],
  templateUrl: './barchart.html',
  styleUrl: './barchart.css',
})
export class Barchart {
host: any;
  svg: any;
  dataContainer: any;
  xAxisContainer: any;
  yAxisContainer: any;
  textLabel: any;

  @Input() data;

  rectWidth = 20;
  padding = 5;
  dimensions: DOMRect;
  innerWidth;
  innerHeight;
  xAxis: any;
  yAxis: any;
  left = 20;
  right = 10;
  bottom = 20;
  top = 20;

  x = d3.scaleBand().paddingInner(0.9).paddingOuter(0.9);
  y = d3.scaleLinear();

  private elementRef = inject(ElementRef);

  constructor() {
    this.host = d3.select(this.elementRef.nativeElement);
  }

  ngOnInit(): void {
    this.svg = this.host.select('svg');

    console.log(this.data);
    
    this.setDimensions();

    this.setElements();

    this.updateChart()
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!this.svg) return;
    this.updateChart();
  }

  setDimensions() {
    this.dimensions = this.svg.node().getBoundingClientRect();
    this.innerWidth = this.dimensions.width - this.left - this.right;
    this.innerHeight = this.dimensions.height - this.top - this.bottom;
    this.svg.attr('viewBox', [
      0,
      0,
      this.dimensions.width,
      this.dimensions.height + 25,
    ]);
  }

  setElements() {
    this.xAxisContainer = this.svg
      .append('g')
      .attr('class', 'xAxisContainer')
      .attr(
        'transform',
        `translate(${this.left}, ${this.top + this.innerHeight})`
      );

    this.yAxisContainer = this.svg
      .append('g')
      .attr('class', 'yAxisContainer')
      .attr('transform', `translate(${this.left}, ${this.top})`);

    this.dataContainer = this.svg
      .append('g')
      .attr('class', 'dataContainer')
      .attr('transform', `translate(${this.left}, ${this.top})`);

    this.textLabel = this.svg
      .append('g')
      .attr('transform', `translate(${0.5 * this.dimensions.width}, 20)`)
      .append('text')
      .attr('class', 'label')
      .style('text-anchor', 'middle')
  }

  updateChart() {
    if (!this.data) return;
    this.setParams();
    this.setAxis();
    this.draw();
  }

  setAxis() {
    const updateXAxis = (xAxisContainer) => {
      xAxisContainer.call(this.xAxis);

      xAxisContainer
        .selectAll('.tick text')
        .attr('transform', 'translate(-10,2)rotate(-45)')
        .style('text-anchor', 'end');
    };

    this.xAxis = d3.axisBottom(this.x);

    this.xAxisContainer
      .transition()
      .duration(500)
      .call(this.xAxis)
      .selectAll('text')
      .text((d) => (d))
      .attr('transform', 'translate(-10,2)rotate(-45)')
      .style('text-anchor', 'end')
      .style('font-size', '5px') // testo più leggibile
      .style('fill', '#333');

    this.yAxis = d3
      .axisLeft(this.y)
      .ticks(5)
      .tickSizeInner(-this.innerWidth)
      .tickFormat(d3.format('$~s'));

    this.yAxisContainer
      .call(this.yAxis)
      .selectAll('text')
      .style('font-size', '6px'); // testo più leggibile;

    this.yAxisContainer.selectAll('.tick line').style('stroke', '#dddddd71');
  }

  setParams() {
    const ids = this.data.map((d) => d.key);
    this.x.domain(ids).range([0, this.innerWidth]);
    const max_salary =
      1.3 * Math.max(...this.data.map((item) => item.amount));
    this.y.domain([0, max_salary]).range([this.innerHeight, 0]);
  }

  draw() {
    const colorScale = d3
      .scaleOrdinal(d3.schemeTableau10) // palette colorata pronta all'uso
      .domain(this.data.map((d) => d.key));

    const bars = this.dataContainer
      .selectAll('rect')
      .data(this.data || [], (d) => d.key);

    bars
      .enter()
      .append('rect')
      .merge(bars)
      .transition()
      .duration(800)
      .attr('x', (d) => this.x(d.key))
      .attr('width', this.x.bandwidth())
      .attr('y', (d) => this.y(d.amount))
      .attr('height', (d) => this.innerHeight - this.y(d.amount))
      .style('fill', (d) => colorScale(d.key));

    bars.exit().transition().duration(500).style('opacity', 0).remove();
  }
}
