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

const suppliers = [
  {
    id: "SUP-001",
    name: "ArcelorMittal Germany",
    country: "Germany",
    products: "Steel, Iron",
    status: "verified",
    emissions: "845 tCO2e",
  },
  {
    id: "SUP-002",
    name: "Norsk Hydro ASA",
    country: "Norway",
    products: "Aluminium",
    status: "verified",
    emissions: "412 tCO2e",
  },
  {
    id: "SUP-003",
    name: "HeidelbergCement",
    country: "Germany",
    products: "Cement",
    status: "pending",
    emissions: "328 tCO2e",
  },
  {
    id: "SUP-004",
    name: "Yara International",
    country: "Norway",
    products: "Fertilizers",
    status: "verified",
    emissions: "257 tCO2e",
  },
  {
    id: "SUP-005",
    name: "Tata Steel Europe",
    country: "Netherlands",
    products: "Steel",
    status: "pending",
    emissions: "436 tCO2e",
  },
]

export default function SuppliersPage() {
  return (
    <>
      <PageHeader title="Suppliers" description="Manage your CBAM-relevant suppliers" />
      <main className="flex-1 p-6">
        <Card>
          <CardHeader>
            <CardTitle>Supplier Directory</CardTitle>
            <CardDescription>
              All suppliers providing CBAM-covered goods
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Supplier Name</TableHead>
                  <TableHead>Country</TableHead>
                  <TableHead>Products</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Emissions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {suppliers.map((supplier) => (
                  <TableRow key={supplier.id}>
                    <TableCell className="font-mono text-sm">{supplier.id}</TableCell>
                    <TableCell className="font-medium">{supplier.name}</TableCell>
                    <TableCell>{supplier.country}</TableCell>
                    <TableCell>{supplier.products}</TableCell>
                    <TableCell>
                      <Badge variant={supplier.status === "verified" ? "default" : "secondary"}>
                        {supplier.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">{supplier.emissions}</TableCell>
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
