import Papa from "papaparse";
import { Row } from "../types";
import { saveAs } from "file-saver";

export async function parseCsv(file: File): Promise<{data: Row[]; errors:any[]}> {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => resolve({ data: results.data as Row[], errors: results.errors }),
      error: (error) => reject(error),
    });
  });
}

export function exportCsv(rows: Row[], visibleKeys: string[]) {
  const data = rows.map((r) => {
    const row: Record<string, any> = {};
    visibleKeys.forEach((k) => (row[k] = r[k] ?? ""));
    return row;
  });
  const csv = Papa.unparse(data);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  saveAs(blob, "export.csv");
}
