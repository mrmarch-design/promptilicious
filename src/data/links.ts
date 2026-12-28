export interface NavItem {
  label: string
  href: string
  newTab?: boolean
}

export const contactHref = 'mailto:konmarzec2@gmail.com'

export const feedbackLink: NavItem = {
  label: 'Feedback',
  href: `${contactHref}?subject=Promptilicious%20feedback`,
}

export const socialLinks: NavItem[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/konmarzec', newTab: true },
  { label: 'Instagram', href: 'https://www.instagram.com/mrmarch.design', newTab: true },
  { label: 'X', href: 'https://x.com/mrcmarch', newTab: true },
  { label: 'Email', href: contactHref, newTab: true },
]

/** Browsers scroll to the start of the page for "#top". */
export const backToTopLink: NavItem = { label: 'Back to top', href: '#top' }
