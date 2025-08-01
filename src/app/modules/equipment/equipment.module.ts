import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { EquipmentListComponent } from './components/list/equipment-list.component';
import { EquipmentCreate } from './components/create/equipment-create/equipment-create';
import { EquipmentDetail } from './components/detail/equipment-detail/equipment-detail';
import { EquipmentEdit } from './components/edit/equipment-edit/equipment-edit';
import { EquipmentSearchComponent } from './components/search/equipment-search/equipment-search';

const routes: Routes = [
  { path: '', component: EquipmentListComponent },
  { path: 'list', component: EquipmentListComponent },
  { path: 'create', component: EquipmentCreate },
  { path: ':id', component: EquipmentDetail },
  { path: ':id/edit', component: EquipmentEdit },
  // Add more equipment routes here as we create more components
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forChild(routes)
  ],
  declarations: [
    EquipmentListComponent,
    EquipmentCreate,
    EquipmentDetail,
    EquipmentEdit,
    EquipmentSearchComponent
  ],
  exports: []
})
export class EquipmentModule { } 