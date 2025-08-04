'use client'

import { use, useState } from 'react'
import {
  Plus,
  ArrowDown,
  ArrowUp,
  Trash2,
  Edit,
  MoreHorizontal
} from 'lucide-react'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { NewModalTransaction } from '@/components/new-modal-transaction'

import {
  useFinanceCategoryList,
  useFinanceTransactionDelete,
  useFinanceTransactionList
} from '@/client/finance/finance'
import { formatDate, formatPrice } from '@/lib/utils'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { Transaction } from '@/client/schemas'
import { useQueryClient } from '@tanstack/react-query'

export default function Transacoes({ params }: { params: { id: string } }) {
  const { id } = use(params)
  const [transactionInitial, setTransactionInitial] =
    useState<Transaction | null>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [searchTransaction, setSearchTransaction] = useState('')
  const [messageSuccess, setMessageSuccess] = useState('')
  const [seeAllHistory, setSeeAllHistory] = useState(false)

  const { data: dataTransactionList } = useFinanceTransactionList({
    search: searchTransaction,
    ordering: '-date'
  })
  const { data: dataCategory } = useFinanceCategoryList()
  const { mutate: mutateTransactionDelete } = useFinanceTransactionDelete()

  const currentMonthTransactions = dataTransactionList?.filter((item) => {
    const today = new Date()
    const itemDate = new Date(item.date)

    return (
      itemDate.getMonth() === today.getMonth() &&
      itemDate.getFullYear() === today.getFullYear()
    )
  })

  const transactions = dataTransactionList

  const visibleTransactions = seeAllHistory
    ? (transactions ?? [])
    : (currentMonthTransactions ?? [])

  const categories = dataCategory

  const queryClient = useQueryClient()

  const getIconType = (type: string) => {
    if (type === 'income' || type === 'Income')
      return <ArrowUp className="w-5 h-5 text-green-600" />
    if (type === 'expense' || type === 'Expense')
      return <ArrowDown className="w-5 h-5 text-red-600" />
  }

  const handleEditTransaction = (transaction: Transaction) => {
    setTransactionInitial(transaction)
    setModalOpen(true)
  }

  const handleDeleteTransaction = (transactionId: number | undefined) => {
    if (transactionId)
      mutateTransactionDelete(
        { id: transactionId },
        {
          onSuccess: () => {
            setMessageSuccess('Transação deletada.')
            queryClient.invalidateQueries({
              queryKey: ['/finance/transaction/']
            })
          }
        }
      )
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Transações</h1>
        <p className="text-sm text-green-500">{messageSuccess}</p>
        {/* Filtros */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Data
            </label>
            <Input
              value={searchTransaction}
              onChange={({ target }) => setSearchTransaction(target.value)}
              type="date"
              placeholder="dd/mm/aaaa"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tipo
            </label>
            <Select
              value={searchTransaction || ''}
              onValueChange={(value) => {
                setSearchTransaction(value === 'all' ? '' : value)
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder="Todos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="income">Receita</SelectItem>
                <SelectItem value="expense">Despesa</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Categoria
            </label>
            <Select
              value={searchTransaction || ''}
              onValueChange={(value) => {
                setSearchTransaction(value === 'all' ? '' : value)
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder="Todas" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                {categories &&
                  categories.map((item) => {
                    if (item.id) {
                      return (
                        <SelectItem key={item.id} value={`${item.name}`}>
                          {item.name}
                        </SelectItem>
                      )
                    }
                  })}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Lista de Transações */}
        <Card>
          <CardContent className="p-0">
            <div className="space-y-0">
              {visibleTransactions && visibleTransactions.length > 0 ? (
                <>
                  {visibleTransactions.map((item, index, array) => (
                    <div
                      key={item.id}
                      className="flex flex-col lg:flex-row items-center justify-between"
                    >
                      <div
                        className={`flex flex-col lg:flex-row items-center justify-between p-4 w-full ${
                          index !== array.length - 1
                            ? 'border-b border-gray-100'
                            : ''
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              item.type === 'income' || item.type === 'expense'
                                ? 'bg-green-100'
                                : 'bg-gray-100'
                            }`}
                          >
                            {getIconType(item.type)}
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">
                              {item.description}
                            </div>
                            <div className="text-sm text-gray-500">
                              {item.type === 'income' && 'Receita'}
                              {item.type === 'expense' && 'Despesa'} |{' '}
                              {
                                categories?.find(
                                  (cat) => cat.id === item.category
                                )?.name
                              }{' '}
                              | {formatDate(item.date)}
                            </div>
                          </div>
                        </div>
                        <div
                          className={`font-semibold ${
                            item.type === 'income'
                              ? 'text-green-600'
                              : 'text-red-600'
                          }`}
                        >
                          {formatPrice(Number(item.amount))}
                        </div>
                      </div>

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() => handleEditTransaction(item)}
                          >
                            <Edit className="w-4 h-4 mr-2" />
                            Editar
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleDeleteTransaction(item.id)}
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Deletar
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  ))}

                  <div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSeeAllHistory(!seeAllHistory)}
                    >
                      {seeAllHistory ? 'Ver menos' : 'Ver todo histórico'}
                    </Button>
                  </div>
                </>
              ) : (
                <p>Sem registros</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Botão Nova Transação */}
      <Button
        onClick={() => {
          setTransactionInitial(null)
          setModalOpen(true)
        }}
        className="fixed bottom-6 right-6 rounded-full w-14 h-14 bg-gray-900 hover:bg-gray-800"
        size="icon"
      >
        <Plus className="w-6 h-6" />
      </Button>

      <NewModalTransaction
        userId={id}
        open={modalOpen}
        onOpenChange={setModalOpen}
        transactionInitial={transactionInitial}
      />
    </div>
  )
}
