import { Component, OnInit } from '@angular/core';
import { Employee } from './employee';
import { EmployeeDataService } from './employe-data.service';

@Component({
  selector: 'app-root',
  templateUrl: './stubb.html',
  styleUrls: ['./stubb.css']
})
export class AppComponent implements OnInit {
  title = 'Angular-with-stubby';
  employees: Employee[] = [];
  isLoading = true;
  errorMessage = '';

  constructor(private employeeDataService: EmployeeDataService) {}

  ngOnInit() {
    this.fetchEmployeeList();
  }

  fetchEmployeeList() {
    this.isLoading = true;
    this.employeeDataService.getEmployees().subscribe({
      next: (data) => {
        this.employees = data;
        console.log(this.employees)
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error fetching data:', error);
        this.errorMessage = 'Failed to load employee data.';
        this.isLoading = false;
      }
    });
  }
}
