'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Plus, ArrowDown, Utensils, Car, Film, Home } from 'lucide-react'
import { NovaTransacaoModal } from '@/components/nova-transacao-modal'

export default function Transacoes() {
  const [modalOpen, setModalOpen] = useState(false)

  const transacoes = [
    {
      id: 1,
      titulo: 'Salário Mensal',
      tipo: 'Receita',
      categoria: 'Salário',
      data: '01/05/2025',
      valor: 5000.0,
      icon: ArrowDown,
      isPositive: true
    },
    {
      id: 2,
      titulo: 'Restaurante',
      tipo: 'Despesa',
      categoria: 'Alimentação',
      data: '03/05/2025',
      valor: -120.0,
      icon: Utensils,
      isPositive: false
    },
    {
      id: 3,
      titulo: 'Uber para trabalho',
      tipo: 'Despesa',
      categoria: 'Transporte',
      data: '04/05/2025',
      valor: -32.0,
      icon: Car,
      isPositive: false
    },
    {
      id: 4,
      titulo: 'Freelance Design',
      tipo: 'Receita',
      categoria: 'Outros',
      data: '10/05/2025',
      valor: 800.0,
      icon: ArrowDown,
      isPositive: true
    },
    {
      id: 5,
      titulo: 'Cinema',
      tipo: 'Despesa',
      categoria: 'Lazer',
      data: '15/05/2025',
      valor: -45.0,
      icon: Film,
      isPositive: false
    },
    {
      id: 6,
      titulo: 'Aluguel',
      tipo: 'Despesa',
      categoria: 'Moradia',
      data: '05/05/2025',
      valor: -1200.0,
      icon: Home,
      isPositive: false
    }
  ]

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Transações</h1>

        {/* Filtros */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Data
            </label>
            <Input type="date" placeholder="dd/mm/aaaa" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tipo
            </label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Todos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos</SelectItem>
                <SelectItem value="receita">Receita</SelectItem>
                <SelectItem value="despesa">Despesa</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Categoria
            </label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Todas" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todas">Todas</SelectItem>
                <SelectItem value="alimentacao">Alimentação</SelectItem>
                <SelectItem value="transporte">Transporte</SelectItem>
                <SelectItem value="lazer">Lazer</SelectItem>
                <SelectItem value="moradia">Moradia</SelectItem>
                <SelectItem value="salario">Salário</SelectItem>
                <SelectItem value="outros">Outros</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Lista de Transações */}
        <Card>
          <CardContent className="p-0">
            <div className="space-y-0">
              {transacoes.map((transacao, index) => {
                const Icon = transacao.icon
                return (
                  <div
                    key={transacao.id}
                    className={`flex items-center justify-between p-4 ${
                      index !== transacoes.length - 1
                        ? 'border-b border-gray-100'
                        : ''
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          transacao.isPositive ? 'bg-green-100' : 'bg-gray-100'
                        }`}
                      >
                        <Icon
                          className={`w-5 h-5 ${transacao.isPositive ? 'text-green-600' : 'text-gray-600'}`}
                        />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">
                          {transacao.titulo}
                        </div>
                        <div className="text-sm text-gray-500">
                          {transacao.tipo} | {transacao.categoria} |{' '}
                          {transacao.data}
                        </div>
                      </div>
                    </div>
                    <div
                      className={`font-semibold ${transacao.isPositive ? 'text-green-600' : 'text-red-600'}`}
                    >
                      {transacao.isPositive ? '+' : ''} R${' '}
                      {Math.abs(transacao.valor).toFixed(2).replace('.', ',')}
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Botão Nova Transação */}
      <Button
        onClick={() => setModalOpen(true)}
        className="fixed bottom-6 right-6 rounded-full w-14 h-14 bg-gray-900 hover:bg-gray-800"
        size="icon"
      >
        <Plus className="w-6 h-6" />
      </Button>

      <NovaTransacaoModal open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  )
}
