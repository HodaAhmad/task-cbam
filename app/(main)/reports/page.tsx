import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Download } from "lucide-react"

const reports = [
  { id: 1, name: "Q1 2026 CBAM Declaration", type: "Quarterly", date: "2026-03-31", size: "4.2 MB" },
  { id: 2, name: "January Emissions Summary", type: "Monthly", date: "2026-01-31", size: "1.8 MB" },
  { id: 3, name: "February Emissions Summary", type: "Monthly", date: "2026-02-28", size: "2.1 MB" },
  { id: 4, name: "Supplier Verification Report", type: "Custom", date: "2026-03-15", size: "3.5 MB" },
  { id: 5, name: "Carbon Liability Forecast", type: "Custom", date: "2026-03-10", size: "1.2 MB" },
  { id: 6, name: "Import Emissions Breakdown", type: "Custom", date: "2026-03-05", size: "2.8 MB" },
]

export default function ReportsPage() {
  return (
    <>
      <PageHeader title="Reports" description="CBAM compliance reports and declarations" />
      <main className="flex-1 p-6">
        <Card>
          <CardHeader>
            <CardTitle>Generated Reports</CardTitle>
            <CardDescription>
              Download CBAM reports, emissions summaries, and compliance declarations.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reports.map((report) => (
                <div
                  key={report.id}
                  className="flex items-center justify-between rounded-lg border p-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                      <FileText className="size-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-medium">{report.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {report.type} &middot; {report.date} &middot; {report.size}
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    <Download className="mr-2 size-4" />
                    Download
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </>
  )
}
