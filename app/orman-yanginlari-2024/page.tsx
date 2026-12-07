import ArsivYili, { arsivMetadata } from '@/components/yil-ozeti/ArsivYili'

export const metadata = arsivMetadata(2024)

export default function Page() {
  return <ArsivYili yil={2024} />
}
