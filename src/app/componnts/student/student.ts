import { Component } from '@angular/core';
import { Student } from '../../models/student';
@Component({
  selector: 'app-student',
  imports: [],
  templateUrl: './student.html',
  styleUrl: './student.css',
})
export class Students {
   student: Student = {
    id: 1,
    name: "John Doe",
    age: 25,
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d"
  };
}
