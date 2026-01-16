import { NextResponse } from "next/server";
import { CsvService } from "@/lib/services/CsvService";
import { SecretSantaService } from "@/lib/services/SecretSantaService";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const currentFile = formData.get("current") as File | null;
    const previousFile = formData.get("previous") as File | null;

    if (!currentFile) {
      return NextResponse.json(
        { error: "Current employee CSV is required" },
        { status: 400 }
      );
    }

    const currentCsv = await currentFile.text();
    const previousCsv = previousFile ? await previousFile.text() : null;

    const employees = CsvService.parseEmployeeList(currentCsv);

    const prevMap = new Map<string, string>();
    if (previousCsv) {
      const prevData = CsvService.parseEmployeeList(previousCsv) as any[];
      prevData.forEach((row: any) => {
        prevMap.set(row.Employee_EmailID, row.Secret_Child_EmailID);
      });
    }

    const assignments = SecretSantaService.assign(employees, prevMap);
    const outputCsv = CsvService.toCsv(assignments);

    return new NextResponse(outputCsv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": "attachment; filename=secret_santa.csv"
      }
    });
  } catch (error: any) {
    console.error("Secret Santa API Error:", error);

    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
