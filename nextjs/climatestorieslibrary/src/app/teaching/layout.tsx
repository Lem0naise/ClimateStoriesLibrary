import { pageMetadata } from '@/utils/seo'

export const metadata = {
  ...pageMetadata('/teaching'),
  keywords: [
    'climate teaching resources',
    'climate change teaching resources',
    'climate change resources for schools',
    'climate lesson plans',
    'climate worksheets',
    'primary school climate change',
    'secondary school climate change',
    'climate justice education',
    'environmental education resources'
  ]
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
