'use client'

import { use, useState } from 'react'
import {
  Plus,
  CreditCard,
  DollarSign,
  MoreHorizontal,
  Edit,
  Trash2,
  CheckCheck
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { NewModalDebt } from '@/components/new-modal-debt'

import {
  useFinanceDebtDelete,
  useFinanceDebtInstallmentList,
  useFinanceDebtInstallmentPartialUpdate,
  useFinanceDebtList,
  useFinanceDebtPartialUpdate
} from '@/client/finance/finance'
import { formatDate, formatPrice } from '@/lib/utils'
import { Debt, DebtInstallment } from '@/client/schemas'
import { useQueryClient } from '@tanstack/react-query'

// Função para pegar o progresso da divida como um todo
export const getProgressOfPaidInstallments = (
  debtId: number | undefined,
  debtInstallmentList: DebtInstallment[] | undefined
) => {
  if (debtInstallmentList) {
    const installments = debtInstallmentList.filter(
      (item) => item.debt === debtId
    )

    const total = installments.length
    const paid = installments.filter((item) => item.paid).length

    const percentage = total === 0 ? 0 : (paid / total) * 100

    return Number(percentage.toFixed(2))
  }
}

export default function DebtPage({ params }: { params: { id: string } }) {
  const [modalOpen, setModalOpen] = useState(false)
  const [debtEditing, setDebtEditing] = useState<Debt | null>(null)
  const [messageSuccess, setMessageSuccess] = useState('')

  const { id } = use(params)

  const { data: dataDebt } = useFinanceDebtList()
  const { data: dataDebtInstallment } = useFinanceDebtInstallmentList()
  const { mutate: mutateDebtInstallmentUpdate } =
    useFinanceDebtInstallmentPartialUpdate()
  const { mutate: mutateDebtDelete } = useFinanceDebtDelete()
  const { mutate: mutateDebtUpdate } = useFinanceDebtPartialUpdate()

  const debts = dataDebt
  const debtInstallmentList = dataDebtInstallment

  const queryClient = useQueryClient()

  // Função para buscar a parcela atual
  const getCurrentInstallment = (debtId: number | undefined) => {
    if (!debtId || !debtInstallmentList) return undefined

    const relevantInstallments = debtInstallmentList
      .filter((item) => item.debt === debtId && !item.paid)
      .sort((a, b) => a.installment_number - b.installment_number)

    if (relevantInstallments.length > 0) {
      return relevantInstallments[0]
    }

    const paidInstallments = debtInstallmentList
      .filter((item) => item.debt === debtId && item.paid)
      .sort((a, b) => a.installment_number - b.installment_number)

    if (paidInstallments.length > 0) {
      return paidInstallments[paidInstallments.length - 1]
    }
    return undefined
  }

  const sortedDebts = debts
    ? debts?.slice().sort((a, b) => {
        // Primeiro critério: dívidas não pagas vêm primeiro
        if (a.paid_off !== b.paid_off) {
          return a.paid_off ? 1 : -1
        }

        // Se ambas têm o mesmo status de pagamento, ordenar por data
        const aInstallment = getCurrentInstallment(a.id)
        const bInstallment = getCurrentInstallment(b.id)

        const aDate = new Date(aInstallment?.due_date || 0)
        const bDate = new Date(bInstallment?.due_date || 0)

        // Se uma das datas é inválida, colocar por último automaticidade
        if (!aInstallment?.due_date && !bInstallment?.due_date) {
          return 0 // Ambas sem data, manter ordem atual
        }
        if (!aInstallment?.due_date) return 1 // A sem data vai para o fim
        if (!bInstallment?.due_date) return -1 // B sem data vai para o fim

        // Para dívidas não pagas: ordenar por proximidade da data (mais próximas primeiro)
        if (!a.paid_off && !b.paid_off) {
          return aDate.getTime() - bDate.getTime()
        }

        // Para dívidas pagas: pode ordenar por data de vencimento também
        return aDate.getTime() - bDate.getTime()
      })
    : []

  const handlePaidDebtInstallment = (id: number | undefined) => {
    const installment = getCurrentInstallment(id)

    if (installment && installment.id) {
      mutateDebtInstallmentUpdate(
        {
          id: installment?.id,
          data: {
            debt: installment?.debt,
            due_date: installment?.due_date,
            installment_amount: installment?.installment_amount,
            installment_number: installment?.installment_number,
            paid: true
          }
        },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({
              queryKey: ['/finance/debt/']
            })
            queryClient.invalidateQueries({
              queryKey: ['/finance/debt-installment/']
            })
            setMessageSuccess('Parcela paga.')
          }
        }
      )
    }
  }

  const handlePaidDebt = (debt: Debt) => {
    if (debt && debt.id) {
      mutateDebtUpdate(
        {
          id: debt.id,
          data: {
            description: debt.description,
            installment_count: debt.installment_count,
            start_date: debt.start_date,
            total_amount: debt.total_amount,
            user: debt.user,
            paid_off: true
          }
        },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({
              queryKey: ['/finance/debt/']
            })
            queryClient.invalidateQueries({
              queryKey: ['/finance/debt-installment/']
            })
            setMessageSuccess('Dívida quitada.')
          }
        }
      )
    }
  }

  const handleNewDebt = () => {
    setDebtEditing(null)
    setModalOpen(true)
  }

  const handleEditDebt = (debt: Debt) => {
    setDebtEditing(debt)
    setModalOpen(true)
  }

  const handleDeleteDebt = (id: number | undefined) => {
    if (id)
      mutateDebtDelete(
        { id: id },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({
              queryKey: ['/finance/debt/']
            })
            queryClient.invalidateQueries({
              queryKey: ['/finance/debt-installment/']
            })
            setMessageSuccess('Divida deletada.')
          }
        }
      )
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Dívidas</h1>
        <div className="text-sm text-green-500 mb-5">
          <p>{messageSuccess}</p>
        </div>
        {/* Grid de Dívidas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sortedDebts && sortedDebts.length > 0 ? (
            sortedDebts.map((debt) => {
              return (
                <Card key={debt.id} className="relative">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <DollarSign className="w-6 h-6 text-gray-600" />
                        <div>
                          <CardTitle className="text-lg font-semibold">
                            {debt.description}
                          </CardTitle>
                          <p className="text-sm text-gray-600">
                            Valor total:{' '}
                            {formatPrice(Number(debt.total_amount))}
                          </p>
                        </div>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          {!debt.paid_off && (
                            <>
                              <DropdownMenuItem
                                onClick={() =>
                                  handlePaidDebtInstallment(debt.id)
                                }
                              >
                                <CreditCard className="w-4 h-4 mr-2" />
                                Pagar
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => handlePaidDebt(debt)}
                              >
                                <CheckCheck className="w-4 h-4 mr-2" />
                                Quitar
                              </DropdownMenuItem>
                            </>
                          )}
                          <DropdownMenuItem
                            onClick={() => handleEditDebt(debt)}
                          >
                            <Edit className="w-4 h-4 mr-2" />
                            Editar
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleDeleteDebt(debt.id)}
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Deletar
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Parcelas: </span>
                        <span className="font-medium">
                          {debt.installment_count > 1
                            ? getCurrentInstallment(debt.id)?.installment_number
                            : debt.installment_count}
                          /{debt.installment_count}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-600">
                          Valor da parcela:{' '}
                        </span>
                        <span className="font-medium">
                          {formatPrice(
                            Number(
                              getCurrentInstallment(debt.id)?.installment_amount
                            )
                          )}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">
                          Data de vencimento:{' '}
                        </span>
                        <span className="font-medium">
                          {formatDate(getCurrentInstallment(debt.id)?.due_date)}
                        </span>
                      </div>
                    </div>

                    {debt.installment_count > 0 ? (
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm text-gray-600">
                            Progresso
                          </span>
                          <span className="text-sm font-medium">
                            {getProgressOfPaidInstallments(
                              debt.id,
                              debtInstallmentList
                            )}
                            %
                          </span>
                        </div>
                        <Progress
                          value={getProgressOfPaidInstallments(
                            debt.id,
                            debtInstallmentList
                          )}
                          className="h-2"
                        />
                      </div>
                    ) : (
                      <></>
                    )}
                  </CardContent>
                </Card>
              )
            })
          ) : (
            <Card>
              <CardContent>
                <div className="flex justify-center items-center p-4">
                  Sem registros
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Botão Nova Dívida */}
      <Button
        onClick={handleNewDebt}
        className="fixed bottom-6 right-6 rounded-full w-14 h-14 bg-gray-900 hover:bg-gray-800"
        size="icon"
      >
        <Plus className="w-6 h-6" />
      </Button>

      <NewModalDebt
        userId={id}
        debtInitial={debtEditing}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </div>
  )
}
