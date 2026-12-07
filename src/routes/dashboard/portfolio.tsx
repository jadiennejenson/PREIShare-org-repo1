import { createFileRoute } from '@tanstack/react-router'
import { PortfolioTable } from '../../components/dashboard/PortfolioTable'

export const Route = createFileRoute('/dashboard/portfolio')({
  component: PortfolioPage,
})

function PortfolioPage() {
  return (
    <main>
      <h1>Portfolio</h1>
      <p>Placeholder for holdings and performance.</p>
      <PortfolioTable />
    </main>
  )
}
