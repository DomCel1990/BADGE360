import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { TransactionRequest } from '../models/transaction.model';

@Injectable({
    providedIn: 'root'
})
export class TransactionService {

  private http = inject(HttpClient);

  createTransaction(body: TransactionRequest) {
    return this.http.post('http://localhost:8080/transaction', body)
  }
}
