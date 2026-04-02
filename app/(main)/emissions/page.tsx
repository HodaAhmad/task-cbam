import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const emissionsByCategory = [
  {
    category: "Steel & Iron",
    directEmissions: "1,024 tCO2e",
    indirectEmissions: "257 tCO2e",
    total: "1,281 tCO2e",
    percentage: 45,
  },
  {
    category: "Aluminium",
    directEmissions: "518 tCO2e",
    indirectEmissions: "279 tCO2e",
    total: "797 tCO2e",
    percentage: 28,
  },
  {
    category: "Cement",
    directEmissions: "456 tCO2e",
    indirectEmissions: "56 tCO2e",
    total: "512 tCO2e",
    percentage: 18,
  },
  {
    category: "Fertilizers",
    directEmissions: "198 tCO2e",
    indirectEmissions: "59 tCO2e",
    total: "257 tCO2e",
    percentage: 9,
  },
]

const monthlyTrend = [
  { month: "January", emissions: 312 },
  { month: "February", emissions: 298 },
  { month: "March", emissions: 423 },
]

export default function EmissionsPage() {
  return (
    <>
      <PageHeader title="Emissions" description="Embedded emissions overview" />
      <main className="flex-1 p-6">
        <div className="grid gap-4 md:grid-cols-4 mb-6">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Total Emissions YTD</CardDescription>
              <CardTitle className="text-2xl">2,847 tCO2e</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">Direct + Indirect</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Direct Emissions</CardDescription>
              <CardTitle className="text-2xl">2,196 tCO2e</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">77% of total</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Indirect Emissions</CardDescription>
              <CardTitle className="text-2xl">651 tCO2e</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">23% of total</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Carbon Price</CardDescription>
              <CardTitle className="text-2xl">€87.50</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">per tCO2e (current)</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2 mb-6">
          <Card>
            <CardHeader>
              <CardTitle>Emissions by Category</CardTitle>
              <CardDescription>Breakdown by product type</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Category</TableHead>
                    <TableHead className="text-right">Direct</TableHead>
                    <TableHead className="text-right">Indirect</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {emissionsByCategory.map((item) => (
                    <TableRow key={item.category}>
                      <TableCell className="font-medium">{item.category}</TableCell>
                      <TableCell className="text-right">{item.directEmissions}</TableCell>
                      <TableCell className="text-right">{item.indirectEmissions}</TableCell>
                      <TableCell className="text-right font-semibold">{item.total}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Monthly Trend</CardTitle>
              <CardDescription>Emissions per month (Q1 2026)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {monthlyTrend.map((item) => (
                  <div key={item.month} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>{item.month}</span>
                      <span className="font-medium">{item.emissions} tCO2e</span>
                    </div>
                    <div className="h-3 rounded-full bg-muted">
                      <div 
                        className="h-3 rounded-full bg-primary transition-all" 
                        style={{ width: `${(item.emissions / 500) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>CBAM Liability Estimate</CardTitle>
            <CardDescription>Based on current emissions and carbon pricing</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-lg border p-4">
                <p className="text-sm text-muted-foreground">Q1 2026 Estimate</p>
                <p className="text-2xl font-bold mt-1">€31,087</p>
              </div>
              <div className="rounded-lg border p-4">
                <p className="text-sm text-muted-foreground">Full Year Projection</p>
                <p className="text-2xl font-bold mt-1">€124,348</p>
              </div>
              <div className="rounded-lg border p-4">
                <p className="text-sm text-muted-foreground">Certificates Required</p>
                <p className="text-2xl font-bold mt-1">1,421</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </>
  )
}
