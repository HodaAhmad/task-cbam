import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const imports = [
  {
    id: "IMP-2026-001",
    date: "2026-03-28",
    supplier: "ArcelorMittal Germany",
    product: "Hot-rolled steel coils",
    quantity: "450 tonnes",
    status: "cleared",
    emissions: "423 tCO2e",
  },
  {
    id: "IMP-2026-002",
    date: "2026-03-25",
    supplier: "Norsk Hydro ASA",
    product: "Aluminium ingots",
    quantity: "120 tonnes",
    status: "cleared",
    emissions: "198 tCO2e",
  },
  {
    id: "IMP-2026-003",
    date: "2026-03-22",
    supplier: "HeidelbergCement",
    product: "Portland cement",
    quantity: "800 tonnes",
    status: "processing",
    emissions: "156 tCO2e",
  },
  {
    id: "IMP-2026-004",
    date: "2026-03-20",
    supplier: "Yara International",
    product: "Urea fertilizer",
    quantity: "200 tonnes",
    status: "cleared",
    emissions: "89 tCO2e",
  },
  {
    id: "IMP-2026-005",
    date: "2026-03-18",
    supplier: "Tata Steel Europe",
    product: "Steel plates",
    quantity: "280 tonnes",
    status: "pending",
    emissions: "267 tCO2e",
  },
]

export default function ImportsPage() {
  return (
    <>
      <PageHeader title="Imports" description="Track your CBAM-covered imports" />
      <main className="flex-1 p-6">
        <div className="grid gap-4 md:grid-cols-3 mb-6">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>This Quarter</CardDescription>
              <CardTitle className="text-2xl">42 imports</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">1,850 tonnes total</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Pending Clearance</CardDescription>
              <CardTitle className="text-2xl">8 imports</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">Awaiting documentation</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Avg. Emissions/Import</CardDescription>
              <CardTitle className="text-2xl">226 tCO2e</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">-12% vs last quarter</p>
            </CardContent>
          </Card>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Import Records</CardTitle>
            <CardDescription>
              Recent imports subject to CBAM reporting
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Import ID</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Supplier</TableHead>
                  <TableHead>Product</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Emissions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {imports.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-mono text-sm">{item.id}</TableCell>
                    <TableCell>{item.date}</TableCell>
                    <TableCell>{item.supplier}</TableCell>
                    <TableCell className="font-medium">{item.product}</TableCell>
                    <TableCell>{item.quantity}</TableCell>
                    <TableCell>
                      <Badge 
                        variant={
                          item.status === "cleared" 
                            ? "default" 
                            : item.status === "processing" 
                            ? "secondary" 
                            : "outline"
                        }
                      >
                        {item.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">{item.emissions}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </>
  )
}
