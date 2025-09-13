import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-create-slot-component',
  imports: [FormsModule, CommonModule],
  templateUrl: './create-slot-component.html',
  styleUrl: './create-slot-component.scss',
})
export class CreateSlotComponent {
  @Output() closeModal = new EventEmitter();
  //change type to object of date
  @Output() payload = new EventEmitter<{ timeSlotsByDate: { [date: string]: string[] } }>();
  @Output() newPayload = new EventEmitter<{}>();

  selectedDate: string = '';
  startTime: string = '';
  endTime: string = '';
  // timeSlots: string[] = [];
  // timeSlotsByDate: { [date: string]: string[] } = {};
  newTimeSlotsByDate: { [date: string]: { startTime: string; endTime: string }[] } = {};
  // [
  //  {date: {startTime:,endtime}},
  //  {date: {startTime:,endtime}},
  // ]
  // freeSlots:

  getDates(): string[] {
    // return Object.keys(this.timeSlotsByDate);
    return Object.keys(this.newTimeSlotsByDate);
  }

  get hasTimeSlots(): boolean {
    //because  Object.keys(...) directly in the Angular template, and Angular doesn't automatically expose the global Object inside templates.
    // return Object.keys(this.timeSlotsByDate).length > 0;
    return Object.keys(this.newTimeSlotsByDate).length > 0;
  }

  addTimeSlot() {
    if (!this.selectedDate || !this.startTime || !this.endTime) {
      alert('Please Fill mandatory fields');
      return;
    }

    const date = this.selectedDate;
    // const slot = `${this.startTime}-${this.endTime}`;

    if (this.startTime >= this.endTime) {
      alert('End time must be after start time.');
      return;
    }
    if (!this.newTimeSlotsByDate[date]) {
      this.newTimeSlotsByDate[date] = [];
    }
    for (let obj of this.newTimeSlotsByDate[date]) {
      // Case 1: Exact match
      if (obj.startTime === this.startTime && obj.endTime === this.endTime) {
        alert('Slot already present');
        return;
      }

      // Case 2: Overlapping slot
      const newStart = this.startTime;
      const newEnd = this.endTime;

      if (
        (newStart >= obj.startTime && newStart < obj.endTime) || // new start inside existing slot
        (newEnd > obj.startTime && newEnd <= obj.endTime) || // new end inside existing slot
        (newStart <= obj.startTime && newEnd >= obj.endTime) // new slot fully covers existing slot
      ) {
        alert('This slot overlaps with an existing booking');
        return;
      }
    }
    this.newTimeSlotsByDate[date].push({ startTime: this.startTime, endTime: this.endTime });
  }
  // addTimeSlot() {
  //   if (!this.selectedDate || !this.startTime || !this.endTime){
  //     alert('Please Fill mandatory fields');
  //     return;
  //   }

  //   const date = this.selectedDate;
  //   const slot = `${this.startTime}-${this.endTime}`;

  //   if (this.startTime >= this.endTime) {
  //     alert('End time must be after start time.');
  //     return;
  //   }

  //   if (!this.timeSlotsByDate[date]) {
  //     this.timeSlotsByDate[date] = [];
  //   }

  //   if (!this.timeSlotsByDate[date].includes(slot)) {
  //     this.timeSlotsByDate[date].push(slot);
  //     this.startTime = '';
  //     this.endTime = '';
  //   } else {
  //     alert('This time slot already exists for the selected date.');
  //   }
  // }

  saveAvailability() {
    // this.payload.emit({
    //   timeSlotsByDate: this.timeSlotsByDate,
    // });
    this.newPayload.emit(this.newTimeSlotsByDate);
    this.newTimeSlotsByDate = {};
    console.log('Saving availability:', this.payload);
    this.cancel();
  }
  // saveAvailability() {
  //   this.payload.emit({
  //     timeSlotsByDate: this.timeSlotsByDate,
  //   });

  //   console.log('Saving availability:', this.payload);
  //   this.cancel();
  // }

  cancel() {
    this.closeModal.emit();
  }

  deleteTimeSlot(index: number, date: string) {
    console.log('index', index, date);
    console.log(this.newTimeSlotsByDate);

    this.newTimeSlotsByDate[date].splice(index, 1);
    if (this.newTimeSlotsByDate[date].length === 0) {
      delete this.newTimeSlotsByDate[date];
    }
  }
  // deleteTimeSlot(index: number, date: string) {
  //   console.log('index', index, date);
  //   console.log(this.timeSlotsByDate);

  //   this.timeSlotsByDate[date].splice(index, 1);
  //   if (this.timeSlotsByDate[date].length === 0) {
  //     delete this.timeSlotsByDate[date];
  //   }
  // }

  editTimeSlot(index: number, date: string,startTime:string,endTime:string) {
    this.selectedDate = date;
    this.startTime =startTime;
    this.endTime = endTime;
    this.deleteTimeSlot(index,date);
  }
}
