import PocketPortfolio from "@/components/ui/pocket-portfolio"
import { RAJ_DATA } from "@/data/raj"

export default function App() {
  return <PocketPortfolio data={RAJ_DATA} accent="#f65ee3" accentForeground="#0f0f0f" collapsedProjects={3} />
}
