import { Navbar, Footer } from '@ldmf/ui'

const NAV_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Updates', href: '/updates' },
  { label: 'Free Courses', href: '/courses' },
  { label: 'Activities', href: '/activities' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Events', href: '/events' },
  { label: 'Donate', href: '/donate' },
  { label: 'Contact', href: '/contact' },
]

const QUICK_LINKS = [
  { label: 'About Us', href: '/about' },
  { label: 'Free Courses', href: '/courses' },
  { label: 'Photo Gallery', href: '/gallery' },
  { label: 'Donate', href: '/donate' },
  { label: 'Volunteer', href: '/volunteer' },
  { label: 'Contact', href: '/contact' },
]

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar links={NAV_LINKS} />
      <main className="flex-1">{children}</main>
      <Footer
        quickLinks={QUICK_LINKS}
        socialLinks={[
          { label: 'Facebook', href: '#' },
          { label: 'Instagram', href: '#' },
          { label: 'YouTube', href: '#' },
        ]}
      />
    </div>
  )
}
