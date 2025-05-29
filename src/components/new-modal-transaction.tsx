'use client'

import { useState } from 'react'
import * as Yup from 'yup'
import { X, Save } from 'lucide-react'
import { Formik } from 'formik'

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Transaction, TransactionType } from '@/client/schemas'
import {
  useFinanceCategoryList,
  useFinanceTransactionCreate,
  useFinanceTransactionPartialUpdate
} from '@/client/finance/finance'
import { CurrencyInput } from './ui/currency-input'
import { useQueryClient } from '@tanstack/react-query'

interface newModalTransactionProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  transactionInitial?: Transaction | null
  userId: string
}

export function NewModalTransaction({
  open,
  onOpenChange,
  transactionInitial,
  userId
}: newModalTransactionProps) {
  const [messageSuccess, setMessageSuccess] = useState('')
  const [messageError, setMessageError] = useState('')

  const { mutate: mutateTransactionUpdate } =
    useFinanceTransactionPartialUpdate()
  const {
    mutate: mutateTransactionCreate,
    isPending: isPendingTransactionCreate
  } = useFinanceTransactionCreate()
  const { data: dataCategory } = useFinanceCategoryList()

  const queryClient = useQueryClient()

  const categories = dataCategory

  const isEditing = !!transactionInitial
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>Nova Transação</DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onOpenChange(false)}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          <div className="text-sm">
            <p className="text-green-500">{messageSuccess}</p>
            <p className="text-red-500">{messageError}</p>
          </div>
        </DialogHeader>

        <Formik
          initialValues={{
            type: transactionInitial?.type || '',
            amount: transactionInitial?.amount || '0',
            description: transactionInitial?.description || '',
            date: transactionInitial?.date || '', // Data atual como padrão
            recurring: transactionInitial?.recurring || false,
            category: transactionInitial?.category
              ? String(transactionInitial.category)
              : ''
          }}
          validationSchema={Yup.object({
            type: Yup.string().required('Selecione o tipo da transação.'),
            amount: Yup.string().required('Valor necessário'),
            description: Yup.string().required('Digite uma descrição'),
            date: Yup.date().required('Data é obrigatória'),
            category: Yup.string()
          })}
          onSubmit={(values, { setSubmitting, setErrors }) => {
            type DebtError = {
              description: string
              amount: string
              user: string
              date: string
              type: string
              category: string
              notes: string
              recurring: string
              detail: string
            }

            if (!isEditing) {
              mutateTransactionCreate(
                {
                  data: {
                    description: values.description,
                    amount: values.amount,
                    user: Number(userId),
                    date: values.date,
                    type: values.type as TransactionType,
                    category:
                      Number(values.category) > 0
                        ? Number(values.category)
                        : null,
                    recurring: values.recurring
                  }
                },
                {
                  onSuccess: () => {
                    setMessageSuccess('Transação criada.')

                    queryClient.invalidateQueries({
                      queryKey: ['/finance/transaction/']
                    })
                    setTimeout(() => {
                      setMessageSuccess('')
                      setMessageError('')
                      onOpenChange(false)
                      setSubmitting(false)
                    }, 2000)
                  },
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  onError: (error: any) => {
                    const err = error as DebtError

                    setErrors({
                      description: err.description || '',
                      amount: err.amount || '',
                      category: err.category || '',
                      date: err.date || '',
                      recurring: err.recurring,
                      type: err.type
                    })

                    if (err.detail) setMessageError(error.detail)
                  }
                }
              )
            } else {
              if (transactionInitial && transactionInitial.id)
                mutateTransactionUpdate(
                  {
                    id: transactionInitial.id,
                    data: {
                      description: values.description,
                      amount: values.amount,
                      user: Number(userId),
                      date: values.date,
                      type: values.type as TransactionType,
                      category:
                        Number(values.category) > 0
                          ? Number(values.category)
                          : null,
                      recurring: values.recurring,
                      debt: transactionInitial.debt,
                      installment: transactionInitial.installment
                    }
                  },
                  {
                    onSuccess: () => {
                      setMessageSuccess('Transação atualizada.')

                      queryClient.invalidateQueries({
                        queryKey: ['/finance/transaction/']
                      })
                      setTimeout(() => {
                        setMessageSuccess('')
                        setMessageError('')
                        onOpenChange(false)
                        setSubmitting(false)
                      }, 2000)
                    },
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    onError: (error: any) => {
                      const err = error as DebtError

                      setErrors({
                        description: err.description || '',
                        amount: err.amount || '',
                        category: err.category || '',
                        date: err.date || '',
                        recurring: err.recurring,
                        type: err.type
                      })

                      if (err.detail) setMessageError(error.detail)
                    }
                  }
                )
            }
          }}
        >
          {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            handleSubmit,
            setFieldValue
          }) => (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="tipo">Tipo</Label>
                  <Select
                    value={values.type}
                    onValueChange={(value) => setFieldValue('type', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="income">Receita</SelectItem>
                      <SelectItem value="expense">Despesa</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-sm text-red-500 p-1">
                    {errors.type && touched.type && errors.type}
                  </p>
                </div>

                <div>
                  <Label htmlFor="date">Data</Label>
                  <Input
                    type="date"
                    id="date"
                    name="date"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.date}
                    placeholder="dd/mm/aaaa"
                  />
                  <p className="text-sm text-red-500 p-1">
                    {errors.date && touched.date && errors.date}
                  </p>
                </div>
              </div>

              <div>
                <Label htmlFor="amount">Valor</Label>
                <CurrencyInput
                  id="amount"
                  name="amount"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.amount}
                />
                <p className="text-sm text-red-500 p-1">
                  {errors.amount && touched.amount && errors.amount}
                </p>
              </div>

              <div>
                <Label htmlFor="categoria">Categoria</Label>
                <Select
                  value={values.category}
                  onValueChange={(value) => setFieldValue('category', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories &&
                      categories.map((item) => {
                        if (item.id) {
                          return (
                            <SelectItem key={item.id} value={`${item.id}`}>
                              {item.name}
                            </SelectItem>
                          )
                        }
                      })}
                  </SelectContent>
                </Select>
                <p className="text-sm text-red-500 p-1">
                  {errors.category && touched.category && errors.category}
                </p>
              </div>

              <div>
                <Label htmlFor="description">Descrição</Label>
                <Input
                  id="description"
                  name="description"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.description}
                  placeholder="Ex: Empréstimo pessoal"
                  className="bg-gray-50"
                  required
                />
                <p className="text-sm text-red-500 p-1">
                  {errors.description &&
                    touched.description &&
                    errors.description}
                </p>
              </div>

              <div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="recurring"
                    name="recurring"
                    checked={values.recurring}
                    onBlur={handleBlur}
                    onCheckedChange={(checked) =>
                      setFieldValue('recurring', checked as boolean)
                    }
                  />
                  <Label htmlFor="recurring">Marcar como recorrente</Label>
                </div>
                <p className="text-sm text-red-500 p-1">
                  {errors.recurring && touched.recurring && errors.recurring}
                </p>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onOpenChange(false)}
                >
                  Cancelar
                </Button>
                <Button
                  disabled={isPendingTransactionCreate}
                  type="submit"
                  className="bg-gray-900 hover:bg-gray-800"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {isPendingTransactionCreate ? 'Salvando...' : 'Salvar'}
                </Button>
              </div>
            </form>
          )}
        </Formik>
      </DialogContent>
    </Dialog>
  )
}
