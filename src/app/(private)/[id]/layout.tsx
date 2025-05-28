import { Header } from '@/components/header'
import { use } from 'react'

export default function PrivateLayout({
  params,
  children
}: {
  params: { id: string }
  children: React.ReactNode
}) {
  const { id } = use(params)
  return (
    <>
      <Header id={id} />
      <main className="min-h-screen bg-gray-50">{children}</main>
      <footer className="bg-white border-t py-4 text-center text-sm text-gray-500">
        © 2025 Wilian S. Santos. Todos os direitos reservados.
      </footer>
    </>
  )
}
