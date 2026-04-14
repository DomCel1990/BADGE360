import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map } from 'rxjs';
import { DataResponse } from '../models/data-response.model';

@Injectable({
  providedIn: 'root',
})
export class ChartService {
  private http = inject(HttpClient);

  getAllData() {
    return this.http.get<DataResponse[]>('http://localhost:8081/data')
  }

  getDataPie() {
    return this.http.get<any>('http://localhost:8081/data/chart').pipe(
      map((res) => ({
        title: '',
        data: res.map((el) => ({
          id: el.id,
          label: el.id,
          value: el.amount,
        })),
      })),
    );
  }

  getDataPieFilter(starDate?: string, andDate?: string) {
    let params = new HttpParams();

    if (starDate) params = params.set('startDate', starDate);

    if (andDate) params = params.set('andDate', andDate);

    return this.http
      .get<any>('http://localhost:8081/data/filter', {
        params,
      })
      .pipe(
        map((res) => ({
          title: '',
          data: res.map((el) => ({
            id: el.id,
            label: el.id,
            value: el.amount,
          })),
        })),
      );
  }

  getDataBarFilter(starDate?: string, andDate?: string) {
    let params = new HttpParams();

    if (starDate) params = params.set('startDate', starDate);

    if (andDate) params = params.set('andDate', andDate);

    console.log(starDate, andDate);

    return this.http
      .get<any>('http://localhost:8081/data/filter/barchart', {
        params,
      })
  }
}
