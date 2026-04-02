import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings" description="Configure CBAM compliance settings" />
      <main className="flex-1 p-6">
        <div className="max-w-2xl space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Company Information</CardTitle>
              <CardDescription>
                Details used for CBAM declarations and reporting.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="company-name">Company Name</Label>
                <Input id="company-name" defaultValue="ACME Industries GmbH" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="eori">EORI Number</Label>
                <Input id="eori" defaultValue="DE123456789012345" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="country">Country of Import</Label>
                <Input id="country" defaultValue="Germany" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Emissions Settings</CardTitle>
              <CardDescription>
                Configure default values for emissions calculations.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Use Default Values</Label>
                  <p className="text-sm text-muted-foreground">
                    Apply EU default emission factors when actual data is unavailable
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Include Indirect Emissions</Label>
                  <p className="text-sm text-muted-foreground">
                    Calculate Scope 2 emissions from electricity consumption
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Notifications</CardTitle>
              <CardDescription>
                Manage compliance alerts and reminders.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Deadline Reminders</Label>
                  <p className="text-sm text-muted-foreground">
                    Get notified before CBAM reporting deadlines
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Supplier Verification Alerts</Label>
                  <p className="text-sm text-muted-foreground">
                    Notify when supplier data needs verification
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Weekly Summary</Label>
                  <p className="text-sm text-muted-foreground">
                    Receive a weekly emissions and import summary
                  </p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Danger Zone</CardTitle>
              <CardDescription>
                Irreversible actions for your account.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <p className="font-medium">Reset All Data</p>
                  <p className="text-sm text-muted-foreground">
                    This will permanently delete all emissions and import data
                  </p>
                </div>
                <Button variant="destructive">Reset Data</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  )
}
