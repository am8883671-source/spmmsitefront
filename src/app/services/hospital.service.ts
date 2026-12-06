import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class HospitalService {
  private apiUrl = "https://spmmsiteback-cv3r.onrender.com/api";

  // Local fallback store so app works seamlessly even if MongoDB is offline
  private localAppointments = [
    {
      _id: 'APT-1001',
      patientName: 'Rohan Deshmukh',
      patientEmail: 'rohan@gmail.com',
      phone: '9876543210',
      department: 'Cardiology',
      doctorName: 'Dr. Rajesh Kulkarni',
      date: '2026-12-05',
      timeSlot: '10:30 AM',
      symptoms: 'Routine heart checkup and ECG',
      status: 'Confirmed'
    },
    {
      _id: 'APT-1002',
      patientName: 'Sneha Patil',
      patientEmail: 'sneha@gmail.com',
      phone: '9823456712',
      department: 'Neurology',
      doctorName: 'Dr. Ananya Sharma',
      date: '2026-12-08',
      timeSlot: '02:00 PM',
      symptoms: 'Frequent migraine headaches',
      status: 'Pending'
    }
  ];

  private localDepartments = [
    {
      _id: 'DEPT-1',
      name: 'Cardiology & Heart Care',
      icon: '❤️',
      headDoctor: 'Dr. Rajesh Kulkarni',
      description: 'Advanced cardiac diagnostics, interventional cardiology, 24/7 cath lab, and heart failure management.',
      doctors: [
        { name: 'Dr. Rajesh Kulkarni', qualification: 'MD, DM (Cardiology)', experience: '18 Years', timing: '10:00 AM - 02:00 PM' },
        { name: 'Dr. Meera Joshi', qualification: 'MBBS, DNB (Cardiology)', experience: '11 Years', timing: '04:00 PM - 08:00 PM' }
      ]
    },
    {
      _id: 'DEPT-2',
      name: 'Neurology & Brain Center',
      icon: '🧠',
      headDoctor: 'Dr. Ananya Sharma',
      description: 'Comprehensive care for stroke, epilepsy, movement disorders, migraine, and neuro-rehabilitation.',
      doctors: [
        { name: 'Dr. Ananya Sharma', qualification: 'MD, DM (Neurology)', experience: '15 Years', timing: '11:00 AM - 03:00 PM' },
        { name: 'Dr. Vikram Gokhale', qualification: 'MCh (Neurosurgery)', experience: '14 Years', timing: '05:00 PM - 08:00 PM' }
      ]
    },
    {
      _id: 'DEPT-3',
      name: 'Orthopedics & Joint Replacement',
      icon: '🦴',
      headDoctor: 'Dr. Siddharth Patwardhan',
      description: 'Robotic knee and hip replacement, sports injury arthroscopy, spine surgery, and trauma care.',
      doctors: [
        { name: 'Dr. Siddharth Patwardhan', qualification: 'MS (Ortho), Fellowship Joint Replacement', experience: '16 Years', timing: '09:30 AM - 01:30 PM' },
        { name: 'Dr. Pooja Nair', qualification: 'DNB (Orthopedics)', experience: '9 Years', timing: '03:30 PM - 07:30 PM' }
      ]
    },
    {
      _id: 'DEPT-4',
      name: 'Pediatrics & Neonatology',
      icon: '👶',
      headDoctor: 'Dr. Kavita Deshpande',
      description: 'Level-III NICU, pediatric vaccinations, growth monitoring, and child wellness clinic.',
      doctors: [
        { name: 'Dr. Kavita Deshpande', qualification: 'MD (Pediatrics)', experience: '19 Years', timing: '10:00 AM - 02:00 PM' },
        { name: 'Dr. Nikhil Chavan', qualification: 'DCH, DNB (Pediatrics)', experience: '8 Years', timing: '05:00 PM - 08:30 PM' }
      ]
    },
    {
      _id: 'DEPT-5',
      name: 'Gynecology & Maternity Care',
      icon: '🩺',
      headDoctor: 'Dr. Sunita Pawar',
      description: 'Painless delivery suites, high-risk pregnancy management, laparoscopic surgery, and fertility care.',
      doctors: [
        { name: 'Dr. Sunita Pawar', qualification: 'MD, DGO (OBGYN)', experience: '21 Years', timing: '10:30 AM - 02:30 PM' },
        { name: 'Dr. Rituja Mane', qualification: 'MS (Obstetrics & Gynecology)', experience: '10 Years', timing: '04:30 PM - 08:00 PM' }
      ]
    },
    {
      _id: 'DEPT-6',
      name: 'Dermatology & Cosmetology',
      icon: '✨',
      headDoctor: 'Dr. Aditi Kulkarni',
      description: 'Clinical dermatology, laser skin treatments, hair restoration, and allergy diagnostics.',
      doctors: [
        { name: 'Dr. Aditi Kulkarni', qualification: 'MD (Dermatology)', experience: '12 Years', timing: '11:00 AM - 04:00 PM' }
      ]
    }
  ];

  private localPatients = [
    { _id: 'PAT-101', name: 'Rohan Deshmukh', email: 'rohan@gmail.com', phone: '9876543210', age: 34, gender: 'Male', bloodGroup: 'O+' },
    { _id: 'PAT-102', name: 'Sneha Patil', email: 'sneha@gmail.com', phone: '9823456712', age: 28, gender: 'Female', bloodGroup: 'A+' },
    { _id: 'PAT-103', name: 'Amitabh Jadhav', email: 'amitabh@gmail.com', phone: '9765432189', age: 52, gender: 'Male', bloodGroup: 'B+' }
  ];

  private localFeedbacks = [
    { _id: 'FB-1', patientName: 'Rohan Deshmukh', patientEmail: 'rohan@gmail.com', department: 'Cardiology', rating: 5, comments: 'Excellent doctors and spotless hospital rooms. Dr. Rajesh Kulkarni explained everything clearly.' },
    { _id: 'FB-2', patientName: 'Sneha Patil', patientEmail: 'sneha@gmail.com', department: 'Neurology', rating: 5, comments: 'Very quick appointment booking and supportive nursing staff at Aarogya Care Hospital.' }
  ];

  private localEnquiries = [
    { _id: 'ENQ-1', name: 'Prashant Shinde', email: 'prashant@gmail.com', phone: '9890112233', subject: 'Health Checkup Package', message: 'Please share details and charges for the Full Body Executive Health Checkup.', status: 'Open' },
    { _id: 'ENQ-2', name: 'Vaishali Kadam', email: 'vaishali@gmail.com', phone: '9850445566', subject: 'Cashless Insurance', message: 'Is Star Health insurance accepted for maternity admission?', status: 'Resolved' }
  ];

  constructor(private http: HttpClient) {}

  getCurrentUser() {
    const data = localStorage.getItem('aarogya_user');
    return data ? JSON.parse(data) : null;
  }

  setCurrentUser(user: any) {
    localStorage.setItem('aarogya_user', JSON.stringify(user));
  }

  logout() {
    localStorage.removeItem('aarogya_user');
  }

  getDepartments(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/departments`).pipe(
      catchError(() => of(this.localDepartments))
    );
  }

  addDepartment(dept: any): Observable<any> {
    this.localDepartments.push({ _id: 'DEPT-' + Date.now(), ...dept, doctors: [{ name: dept.headDoctor, qualification: 'MD / MS Specialist', experience: '12 Years', timing: '10:00 AM - 04:00 PM' }] });
    return this.http.post(`${this.apiUrl}/departments`, dept).pipe(
      catchError(() => of(dept))
    );
  }

  deleteDepartment(id: string): Observable<any> {
    this.localDepartments = this.localDepartments.filter(d => d._id !== id);
    return this.http.delete(`${this.apiUrl}/departments/${id}`).pipe(
      catchError(() => of({ message: 'Deleted' }))
    );
  }

  bookAppointment(data: any): Observable<any> {
    const newApt = { _id: 'APT-' + Math.floor(1000 + Math.random() * 9000), status: 'Confirmed', ...data };
    this.localAppointments.unshift(newApt);
    return this.http.post(`${this.apiUrl}/appointments`, data).pipe(
      catchError(() => of({ appointment: newApt }))
    );
  }

  getAppointments(email?: string): Observable<any[]> {
    const url = email ? `${this.apiUrl}/appointments?email=${email}` : `${this.apiUrl}/appointments`;
    return this.http.get<any[]>(url).pipe(
      catchError(() => {
        if (email && email !== 'admin@123') {
          const filtered = this.localAppointments.filter(a => a.patientEmail.toLowerCase() === email.toLowerCase());
          return of(filtered.length ? filtered : this.localAppointments);
        }
        return of(this.localAppointments);
      })
    );
  }

  updateAppointmentStatus(id: string, status: string): Observable<any> {
    const apt = this.localAppointments.find(a => a._id === id);
    if (apt) apt.status = status;
    return this.http.put(`${this.apiUrl}/appointments/${id}`, { status }).pipe(
      catchError(() => of(apt))
    );
  }

  getPatients(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/patients`).pipe(
      catchError(() => of(this.localPatients))
    );
  }

  deletePatient(id: string): Observable<any> {
    this.localPatients = this.localPatients.filter(p => p._id !== id);
    return this.http.delete(`${this.apiUrl}/patients/${id}`).pipe(
      catchError(() => of({ message: 'Deleted' }))
    );
  }

  submitFeedback(fb: any): Observable<any> {
    const item = { _id: 'FB-' + Date.now(), ...fb };
    this.localFeedbacks.unshift(item);
    return this.http.post(`${this.apiUrl}/feedback`, fb).pipe(
      catchError(() => of(item))
    );
  }

  getFeedbacks(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/feedback`).pipe(
      catchError(() => of(this.localFeedbacks))
    );
  }

  deleteFeedback(id: string): Observable<any> {
    this.localFeedbacks = this.localFeedbacks.filter(f => f._id !== id);
    return this.http.delete(`${this.apiUrl}/feedback/${id}`).pipe(
      catchError(() => of({ message: 'Deleted' }))
    );
  }

  submitEnquiry(enq: any): Observable<any> {
    const item = { _id: 'ENQ-' + Date.now(), status: 'Open', ...enq };
    this.localEnquiries.unshift(item);
    return this.http.post(`${this.apiUrl}/enquiries`, enq).pipe(
      catchError(() => of(item))
    );
  }

  getEnquiries(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/enquiries`).pipe(
      catchError(() => of(this.localEnquiries))
    );
  }

  resolveEnquiry(id: string): Observable<any> {
    const enq = this.localEnquiries.find(e => e._id === id);
    if (enq) enq.status = 'Resolved';
    return this.http.put(`${this.apiUrl}/enquiries/${id}`, {}).pipe(
      catchError(() => of(enq))
    );
  }

  registerUser(user: any): Observable<any> {
    this.localPatients.unshift({ _id: 'PAT-' + Date.now(), ...user });
    return this.http.post(`${this.apiUrl}/register`, user).pipe(
      catchError(() => of({ user }))
    );
  }
}
