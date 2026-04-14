import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TransactionService } from '../../services/transaction.service';
import { TransactionRequest } from '../../models/transaction.model';
import { Router } from '@angular/router';
import { CATEGORY, TYPE } from '../../constants/form-transaction.costant';

@Component({
  selector: 'app-form-transaction',
  imports: [ReactiveFormsModule],
  templateUrl: './form-transaction.html',
  styleUrl: './form-transaction.css',
})
export class FormTransaction implements OnInit {
  form!: FormGroup;
  type = TYPE;
  category = CATEGORY;

  private formBuilder = inject(FormBuilder);
  private transactionService = inject(TransactionService);
  private route = inject(Router);



  ngOnInit(): void {
    this.form = this.formBuilder.group({
      type: [null, Validators.required],
      category: [null, Validators.required],
      date: [null, Validators.required],
      description: [null, Validators.required],
      amount: [null, Validators.required],
    })
  }

  onSubmit() {
    console.log(this.form.value)
    this.transactionService.createTransaction(this.form.value as TransactionRequest).subscribe();
  }
}
