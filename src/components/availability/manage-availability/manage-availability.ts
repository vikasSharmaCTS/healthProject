import { CommonModule, Time } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CreateSlotComponent } from '../create-slot-component/create-slot-component';

@Component({
  selector: 'app-manage-availability',
  imports: [FormsModule, CommonModule, CreateSlotComponent],
  templateUrl: './manage-availability.html',
  styleUrl: './manage-availability.scss',
})
export class ManageAvailability {
  headings: string[] = ['S No.', 'Date', 'Start Time','End Time', 'Actions'];
  showSlotForm = false;
  // timeSlotsByDate: { [date: string]: string[] } = {};
  newTimeSlotsByDate: { [date: string]: { startTime: string; endTime: string }[] } = {};
  tableData: { date: string; startTime: string; endTime:string }[] = []


  getFlattenedSlots(): { date: string; startTime: string; endTime:string }[] {
    // const result: { date: string; startTime: string; endTime:string }[] = []

    for (const date in this.newTimeSlotsByDate) {
      const timeArray = this.newTimeSlotsByDate[date];

      // Loop through each time slot for that date
      for (const time of timeArray) {
        // result.push({ date: date, time: time });
        console.log('timeeee',time);
        this.tableData.push({ date: date, startTime: time.startTime, endTime: time.endTime });
      }
    }

    return this.tableData;
  }
  // getFlattenedSlots(): { date: string; time: string }[] {
  //   const result: { date: string; time: string }[] = [];

  //   for (const date in this.timeSlotsByDate) {
  //     const timeArray = this.timeSlotsByDate[date];

  //     // Loop through each time slot for that date
  //     for (const time of timeArray) {
  //       result.push({ date: date, time: time });
  //     }
  //   }

  //   return result;
  // }

  // handlePayload(event: { timeSlotsByDate: { [date: string]: string[] } }) {
  //   console.log('sdf', event);

  //   for (const date in event.timeSlotsByDate) {
  //     if (this.timeSlotsByDate[date]) {
  //       // Append new time slots to existing date
  //       this.timeSlotsByDate[date].push(...event.timeSlotsByDate[date]);
  //     } else {
  //       // Add new date entry
  //       this.timeSlotsByDate[date] = [...event.timeSlotsByDate[date]];
  //     }
  //   }
  // }
  newHandlePayload(event:any) {
    console.log('sdf', event);

    for (const date in event) {
      if (this.newTimeSlotsByDate[date]) {
        // Append new time slots to existing date
        this.newTimeSlotsByDate[date].push(...event[date]);
      } else {
        // Add new date entry
        this.newTimeSlotsByDate[date] = [...event[date]];
      }
    }
    this.getFlattenedSlots();
    this.newTimeSlotsByDate = {}
  }
  deleteTimeSlot(slot: { date: string; startTime: string; endTime: string; },index:number){
    this.tableData.splice(index,1);
  }
  editTimeSlot(){

  }
}


// [
//  {date: {startTime:,endtime}},
//  {date: {startTime:,endtime}},
// ]
