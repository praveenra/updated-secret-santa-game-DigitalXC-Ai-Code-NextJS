import Papa from "papaparse";
import { Employee } from "../models/Employee";

function normalizeHeader(header: string) {
  return header.replace(/\uFEFF/g, "").trim().toLowerCase();
}

export class CsvService {
  private static parse(csv: string): any[] {
    const result = Papa.parse(csv, {
      header: true,
      skipEmptyLines: true,
      transformHeader: normalizeHeader
    });

    // ❗ Only fail on truly fatal errors
    const fatalErrors = result.errors.filter(
      (e) => e.code === "TooFewFields" || e.code === "TooManyFields"
    );

    if (fatalErrors.length) {
      console.error("CSV Fatal Errors:", fatalErrors);
      throw new Error("Invalid CSV format");
    }

    return result.data;
  }

  static parseEmployeeList(csv: string): Employee[] {
    return this.parse(csv).map((row: any, index) => {
      if (!row.employee_name || !row.employee_emailid) {
        throw new Error(
          `Missing Employee_Name or Employee_EmailID at row ${index + 2}`
        );
      }

      return new Employee(row.employee_name, row.employee_emailid);
    });
  }

  static parsePreviousAssignments(csv: string): Map<string, string> {
    const map = new Map<string, string>();

    this.parse(csv).forEach((row: any) => {
      if (row.employee_emailid && row.secret_child_emailid) {
        map.set(row.employee_emailid, row.secret_child_emailid);
      }
    });

    return map;
  }

  static toCsv(data: any[]): string {
    return Papa.unparse(data);
  }
}
