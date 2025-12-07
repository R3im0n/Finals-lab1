import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from
'@angular/fire/firestore';

@Component({
selector: 'app-root',
standalone: true,
imports: [CommonModule, FormsModule],
templateUrl: './app.html',
styleUrls: ['./app.css']
})
export class AppComponent {
title = signal('APPDEV Angular with Firebase Demonstration with Student Management System');

userName = signal('');
studentName = signal('');
studentPassword = signal('');
studentEmail = signal('');
studentCourse = signal('');

students: any[] = [];

constructor(private firestore: Firestore) {
const studentsCollection = collection(this.firestore, 'students');
collectionData(studentsCollection, { idField: 'id' })
.subscribe(data => {
this.students = data; // Assign to array so Angular detects changes
});
}

addStudent() {
const name = this.studentName();
const user = this.userName();
const course = this.studentCourse();
const email = this.studentEmail();
const password = this.studentPassword();
if (name && user) {
const studentsCollection = collection(this.firestore, 'students');
addDoc(studentsCollection, { name, user, course, email, password});
this.studentName.set('');
this.studentPassword.set('');
this.studentCourse.set('');
this.studentEmail.set('');
}
}

deleteStudent(id: string) {
const studentDoc = doc(this.firestore, `students/${id}`);
deleteDoc(studentDoc);
}

updateStudent(id: string, newName: string, newPassword: string, newCourse: string, newEmail: string) {
const studentDoc = doc(this.firestore, `students/${id}`);
updateDoc(studentDoc, { name: newName, password: newPassword, course: newCourse, email: newEmail});
}
}
