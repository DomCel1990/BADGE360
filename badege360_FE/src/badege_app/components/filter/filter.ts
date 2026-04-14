import { Component, EventEmitter, inject, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-filter',
  imports: [ReactiveFormsModule],
  templateUrl: './filter.html',
  styleUrl: './filter.css',
})
export class Filter implements OnInit {
  form: FormGroup;

  @Output() formEmitter = new EventEmitter<{
    starDate: string;
    andDate: string;
  }>();

  private formbuilder = inject(FormBuilder);

  ngOnInit(): void {
    this.form = this.formbuilder.group({
      starDate: [null],
      andDate: [null],
    });
  }

  onSumit() {
    const value = this.form.value;

    this.formEmitter.emit(value);
  }
}
