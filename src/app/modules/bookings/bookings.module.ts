import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { BookingList } from './components/list/booking-list/booking-list';
import { BookingCreate } from './components/create/booking-create/booking-create';
import { BookingDetail } from './components/detail/booking-detail/booking-detail';

const routes: Routes = [
  // Add booking routes here as we create more components
];

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(routes)
  ],
  declarations: [
    // Add booking components here
  
    BookingList,
    BookingCreate,
    BookingDetail
  ],
  exports: []
})
export class BookingsModule { } 