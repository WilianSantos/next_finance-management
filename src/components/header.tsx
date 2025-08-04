'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
  PieChart,
  List,
  CreditCard,
  User,
  LogOut,
  DollarSign,
  Tag,
  Menu
} from 'lucide-react'
import { useFinanceLogoutCreate } from '@/client/finance/finance'
import { useEffect, useState } from 'react'

export function Header({ id }: { id: string }) {
  const pathname = usePathname()
  const router = useRouter()
  const [menuIsOpen, setMenuIsOpen] = useState(false)

  const { mutate: mutateLogout, isSuccess } = useFinanceLogoutCreate()

  const haldleLogout = () => {
    mutateLogout()
  }

  useEffect(() => {
    if (isSuccess) {
      router.push('/login')
    }
  })

  // Change the condition to check for public routes
  if (pathname === '/login' || pathname === '/cadastro') {
    return null
  }

  const navItems = [
    { href: `/${id}`, label: 'Resumo', icon: PieChart },
    { href: `/${id}/transacoes`, label: 'Transações', icon: List },
    { href: `/${id}/dividas`, label: 'Dívidas', icon: CreditCard },
    { href: `/${id}/categorias`, label: 'Categorias', icon: Tag },
    { href: `/${id}/perfil`, label: 'Perfil', icon: User }
  ]

  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3 w-full">
      <div className="flex flex-col lg:flex-row lg:items-center">
        <div className="max-w-7xl w-full mx-auto flex items-center justify-between gap-5">
          <div className="flex items-center gap-2">
            <DollarSign className="w-6 h-6 text-gray-700" />
            <h1 className="text-xl font-semibold text-gray-900">
              FinançasFácil
            </h1>
          </div>

          <div
            onClick={() => setMenuIsOpen(!menuIsOpen)}
            className=" block sm:block md:block lg:hidden cursor-pointer"
          >
            <Menu className="w-10 h-10 text-gray-700" />
          </div>
        </div>
        <div className={`${menuIsOpen ? 'block' : 'hidden lg:block'}`}>
          <nav className="flex flex-col items-center justify-start w-full lg:gap-6 lg:flex-row">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href

              return (
                <div
                  key={item.href}
                  className="flex flex-col w-full mt-5 lg:mt-0"
                >
                  <Link
                    href={item.href}
                    className={`w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-gray-900 text-white'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-4 h-4 mr-2" />
                    {item.label}
                  </Link>
                </div>
              )
            })}

            <Button
              variant="ghost"
              size="sm"
              className="text-gray-600 hover:text-gray-900 w-full justify-start flex items-center px-3 py-2"
              onClick={haldleLogout}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sair
            </Button>
          </nav>
        </div>
      </div>
    </header>
  )
}
