import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Barchart } from '../../components/barchart/barchart';
import { Card } from '../../components/card/card';

import { Table } from '../../components/table/table';
import { ResultData } from '../../models/result-response.model';
import { ChartService } from '../../services/chart.service';
import { ResultService } from '../../services/result.service';
import { PieChart } from '../../components/pie-chart/pie-chart';
import { IPieData } from '../../models/pie-chart.model';
import { Filter } from '../../components/filter/filter';
import { BarChartModel } from '../../models/bar-chart.model';

@Component({
  selector: 'app-dashboard',
  imports: [PieChart, Barchart, Card, Table, CommonModule, Filter],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  result_data$!: Observable<ResultData>;
  pie_data$!: Observable<IPieData>;
  bar_data$!: Observable<any>;
  all_data$: Observable<any>;

  private chartService = inject(ChartService);
  private resultService = inject(ResultService);

  ngOnInit(): void {
    this.pie_data$ = this.chartService.getDataPie();

    this.result_data$ = this.resultService.getDataPie();

    this.bar_data$ = this.chartService.getDataBarFilter();

    this.all_data$ = this.chartService.getAllData();
  }

  onFormEmitter(event) {
    console.log(event);
    
    this.pie_data$ = this.chartService.getDataPieFilter(
      event.starDate,
      event.andDate
    );

    this.bar_data$ = this.chartService.getDataBarFilter(
      event.starDate,
      event.andDate
    );
  }
}
