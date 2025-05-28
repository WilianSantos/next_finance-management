'use client'

import { use, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { AlertTriangle, CreditCard, Car, Home } from 'lucide-react'
import { useFinanceUserSummaryList } from '@/client/finance/finance'
import { Item } from '@radix-ui/react-select'
import { formatPrice } from '@/lib/utils'

export default function Dashboard({ params }: { params: { id: string } }) {
  const router = useRouter()
  const { id } = use(params)
  const { data } = useFinanceUserSummaryList({ search: id })
  const userSummary = data?.[0]

  const alertas = [
    {
      id: 1,
      titulo: 'Cartão de Crédito',
      vencimento: '27/06/2025',
      valor: 'R$ 1.200,00',
      icon: CreditCard
    },
    {
      id: 2,
      titulo: 'Financiamento Auto',
      vencimento: '02/07/2025',
      valor: 'R$ 850,00',
      icon: Car
    },
    {
      id: 3,
      titulo: 'Aluguel',
      vencimento: '05/07/2025',
      valor: 'R$ 1.500,00',
      icon: Home
    }
  ]

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Saldo Atual */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle className="text-sm font-medium text-gray-600">
            Saldo Atual
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-gray-900">
            {formatPrice(Number(userSummary?.current_balance))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gráfico de Pizza - Receitas vs Despesas */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">
              Gráfico de Pizza
            </CardTitle>
            <p className="text-sm text-gray-600">Receitas vs Despesas</p>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <div className="w-48 h-48 rounded-full bg-gradient-to-r from-gray-300 to-gray-400 flex items-center justify-center mb-4">
              <div className="text-center text-white">
                <div className="text-sm font-medium">Gráfico de Pizza</div>
                <div className="text-xs">Receitas vs</div>
                <div className="text-xs">Despesas</div>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-gray-800"></div>
                <span>Receitas</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                <span>Despesas</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Gráfico de Barras */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">
              Gráfico de Barras
            </CardTitle>
            <p className="text-sm text-gray-600">Gastos últimos 6 meses</p>
          </CardHeader>
          <CardContent>
            <div className="h-48 bg-gray-200 rounded-lg flex items-center justify-center">
              <div className="text-center text-gray-600">
                <div className="text-sm font-medium">Gráfico de Barras</div>
                <div className="text-xs">Gastos últimos 6 meses</div>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Evolução dos gastos (2025)
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Alertas de Dívidas */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg font-semibold">
            <AlertTriangle className="w-5 h-5 text-yellow-500" />
            Alertas de Dívidas Próximas do Vencimento
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {alertas.map((alerta) => {
            const Icon = alerta.icon
            return (
              <div
                key={alerta.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5 text-gray-600" />
                  <div>
                    <div className="font-medium text-gray-900">
                      {alerta.titulo}
                    </div>
                    <div className="text-sm text-gray-600">
                      Vence em {alerta.vencimento}
                    </div>
                  </div>
                </div>
                <div className="font-semibold text-gray-900">
                  {alerta.valor}
                </div>
              </div>
            )
          })}
        </CardContent>
      </Card>
    </div>
  )
}
