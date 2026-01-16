import { Employee } from "../models/Employee";

export class SecretSantaService {
  static assign(
    employees: Employee[],
    previousAssignments: Map<string, string>
  ) {
    const maxAttempts = 1000;
    let attempts = 0;

    while (attempts < maxAttempts) {
      attempts++;

      const shuffled = [...employees].sort(() => Math.random() - 0.5);

      const valid = employees.every((emp, i) => {
        const child = shuffled[i];
        return (
          emp.email !== child.email &&
          previousAssignments.get(emp.email) !== child.email
        );
      });

      if (valid) {
        return employees.map((emp, i) => ({
          Employee_Name: emp.name,
          Employee_EmailID: emp.email,
          Secret_Child_Name: shuffled[i].name,
          Secret_Child_EmailID: shuffled[i].email
        }));
      }
    }

    throw new Error(
      "Unable to generate valid Secret Santa assignments with given constraints"
    );
  }
}
