import { Component, Input } from '@angular/core';
import { DataResponse } from '../../models/data-response.model';

@Component({
  selector: 'app-table',
  imports: [],
  templateUrl: './table.html',
  styleUrl: './table.css',
})
export class Table {

  @Input({required: true}) data: DataResponse[];

  onDelete(event: number) {
    
  }
}
