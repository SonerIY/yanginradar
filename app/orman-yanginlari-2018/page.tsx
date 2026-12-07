import ArsivYili, { arsivMetadata } from '@/components/yil-ozeti/ArsivYili'

export const metadata = arsivMetadata(2018)

export default function Page() {
  return <ArsivYili yil={2018} />
}
