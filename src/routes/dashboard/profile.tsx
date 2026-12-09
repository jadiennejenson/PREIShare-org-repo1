import { createFileRoute } from '@tanstack/react-router'
import { ProfileCard } from '../../components/dashboard/ProfileCard'


function ProfilePage() {
  return <ProfileCard />
}

export const Route = createFileRoute('/dashboard/profile')({
  component: ProfilePage,
})