import { auth } from "@/auth"
import { redirect } from "next/navigation"
import DashboardShell from "@/components/dashboard/dashboard-shell"

export const metadata = {
  title: "Dashboard - SEO.LeadsKe.Pro",
  description: "Your complete SEO command center - track rankings, audit sites, analyze competitors",
}

export default async function DashboardLayout({ children }) {
  const session = await auth()

  if (!session) {
    redirect("/login")
  }

  return <DashboardShell user={session.user}>{children}</DashboardShell>
}
