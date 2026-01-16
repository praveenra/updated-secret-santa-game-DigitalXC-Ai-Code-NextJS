import { SecretSantaService } from "../lib/services/SecretSantaService";
import { Employee } from "../lib/models/Employee";

describe("Secret Santa Assignment", () => {
  test("No employee is assigned to themselves", () => {
    const employees = [
      new Employee("A", "a@mail.com"),
      new Employee("B", "b@mail.com"),
      new Employee("C", "c@mail.com")
    ];

    const result = SecretSantaService.assign(employees, new Map());

    result.forEach((r) => {
      expect(r.Employee_EmailID).not.toBe(r.Secret_Child_EmailID);
    });
  });

  test("Each employee has exactly one unique secret child", () => {
    const employees = [
      new Employee("A", "a@mail.com"),
      new Employee("B", "b@mail.com"),
      new Employee("C", "c@mail.com")
    ];

    const result = SecretSantaService.assign(employees, new Map());

    const children = result.map((r) => r.Secret_Child_EmailID);
    const uniqueChildren = new Set(children);

    expect(uniqueChildren.size).toBe(employees.length);
  });

  test("Previous year assignments are avoided when possible", () => {
  const employees = [
    new Employee("A", "a@mail.com"),
    new Employee("B", "b@mail.com"),
    new Employee("C", "c@mail.com")
  ];

  const previous = new Map<string, string>();
  previous.set("a@mail.com", "b@mail.com");

  const result = SecretSantaService.assign(employees, previous);

  result.forEach((r) => {
    if (r.Employee_EmailID === "a@mail.com") {
      expect(r.Secret_Child_EmailID).not.toBe("b@mail.com");
    }
  });
});

});
