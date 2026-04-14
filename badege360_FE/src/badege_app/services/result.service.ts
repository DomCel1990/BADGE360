import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ResultData, ResultResponse } from '../models/result-response.model';
import { map } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class ResultService {

  private http = inject(HttpClient);

  getDataPie() {
    return this.http.get<ResultResponse>('http://localhost:8081/data/result')
    .pipe(
        map( resul => ({
        resultData: [
                {
                    value: resul.total,
                    description: 'Saldo Totale',
                    variation: resul.variation
                },
                {
                    value: resul.enter_month,
                    description: 'Entrate Mese'
                },
                {
                    value: resul.exit_month,
                    description: 'Uscite Mese'
                },
                {
                    value: resul.sold,
                    description: 'BudgetRimanente'
                }
            ]
        }) as ResultData)
    );
  }
}
