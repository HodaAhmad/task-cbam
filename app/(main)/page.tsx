import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function DashboardPage() {
  return (
    <>
      <PageHeader title="Dashboard" description="CBAM compliance overview" />
      <main className="flex-1 p-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Total Suppliers</CardDescription>
              <CardTitle className="text-3xl">47</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">12 pending verification</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Active Imports</CardDescription>
              <CardTitle className="text-3xl">156</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">+23 this quarter</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Total Emissions</CardDescription>
              <CardTitle className="text-3xl">2,847</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">tCO2e this year</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>CBAM Liability</CardDescription>
              <CardTitle className="text-3xl">€124k</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">Estimated for 2026</p>
            </CardContent>
          </Card>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest updates from your imports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { action: "New shipment received from Supplier A", time: "2 hours ago" },
                  { action: "Emissions data updated for Steel Import #142", time: "4 hours ago" },
                  { action: "CBAM report generated for Q1 2026", time: "Yesterday" },
                  { action: "Supplier B verification completed", time: "2 days ago" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between border-b pb-2 last:border-0 last:pb-0">
                    <span className="text-sm">{item.action}</span>
                    <span className="text-xs text-muted-foreground">{item.time}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Emissions by Category</CardTitle>
              <CardDescription>Breakdown by product type</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { category: "Steel & Iron", percentage: 45, emissions: "1,281 tCO2e" },
                  { category: "Aluminium", percentage: 28, emissions: "797 tCO2e" },
                  { category: "Cement", percentage: 18, emissions: "512 tCO2e" },
                  { category: "Fertilizers", percentage: 9, emissions: "257 tCO2e" },
                ].map((item, index) => (
                  <div key={index} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span>{item.category}</span>
                      <span className="text-muted-foreground">{item.emissions}</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted">
                      <div 
                        className="h-2 rounded-full bg-primary" 
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  )
}
