import Image from 'next/image'
import Link from 'next/link'

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="SHG Designs home">
      <Image src="/brand/shg-mark.png" alt="" width={37} height={40} priority />
      <span className="text-xl font-extrabold tracking-tight text-brand-800">SHG Designs</span>
    </Link>
  )
}
