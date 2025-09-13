import { Component, Input } from '@angular/core';
import { ManageAvailability } from "../availability/manage-availability/manage-availability";
import { CommonModule } from '@angular/common';
import { CreateSlotComponent } from '../availability/create-slot-component/create-slot-component';

@Component({
  selector: 'app-header-component',
  imports: [ManageAvailability,CreateSlotComponent,CommonModule],
  templateUrl: './header-component.html',
  styleUrl: './header-component.scss'
})
export class HeaderComponent {
  @Input() title:string = ''
  @Input() name:string = ''
  showAvailabilityModal = false;
  showform(){
    console.log('bef',this.showAvailabilityModal)
    this.showAvailabilityModal = true
    console.log('after',this.showAvailabilityModal)
  }
}
