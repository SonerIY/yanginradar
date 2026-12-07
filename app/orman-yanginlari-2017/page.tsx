import ArsivYili, { arsivMetadata } from '@/components/yil-ozeti/ArsivYili'

export const metadata = arsivMetadata(2017)

export default function Page() {
  return <ArsivYili yil={2017} />
}
