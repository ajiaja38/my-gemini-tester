import type { IUser } from "../interface/IUser.interface";

export class Employee {
  private employeeId: string;
  private user: IUser;
  private salary: number = 0;

  constructor(employeeId: string, user: IUser) {
    this.employeeId = employeeId;
    this.user = user;
  }

  public setSalary(salary: number): void {
    if (salary <= 0) throw new Error("Salary must be greater than 0");

    this.salary = salary;
  }

  public printEmployee(): void {
    console.log(`Employee ID: ${this.employeeId}`);
    console.log(`Employee Name: ${this.user.name}`);
    console.log(`Employee Age: ${this.user.age}`);
    console.log(`Employee Salary: ${this.salary}`);
  }
}
