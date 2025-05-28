'use client'

import { Formik } from 'formik'
import * as Yup from 'yup'
import { useState } from 'react'
import { ArrowLeft, Save } from 'lucide-react'
import { useQueryClient } from '@tanstack/react-query'

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

import { CurrencyInput } from './ui/currency-input'

import { Debt } from '@/client/schemas'
import {
  useFinanceDebtCreate,
  useFinanceDebtPartialUpdate
} from '@/client/finance/finance'
import { Checkbox } from './ui/checkbox'

interface NovaDividaModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  userId: string
  debtInitial?: Debt | null
}

export function NewModalDebt({
  open,
  onOpenChange,
  userId,
  debtInitial
}: NovaDividaModalProps) {
  const [messageSuccess, setMessageSuccess] = useState('')
  const [messageError, setMessageError] = useState('')

  const { mutate: mutateDebtCreate, isPending: isPendingDebtCreate } =
    useFinanceDebtCreate()
  const { mutate: mutateDebtUpdate, isPending: isPendingDebtUpdate } =
    useFinanceDebtPartialUpdate()

  const queryClient = useQueryClient()

  const isEditing = !!debtInitial

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            {isEditing ? 'Editar Dívida' : 'Adicionar Nova Dívida'}
          </DialogTitle>
          <p className="text-sm text-gray-600">
            Preencha os campos abaixo para cadastrar uma nova dívida.
          </p>
          <div>
            <div className="text-sm text-green-600">
              <p>{messageSuccess}</p>
            </div>
            <div className="text-sm text-red-600">
              <p>{messageError}</p>
            </div>
          </div>
        </DialogHeader>

        <Formik
          initialValues={{
            description: debtInitial?.description || '',
            totalAmount: debtInitial?.total_amount || '0',
            installmentCount: debtInitial?.installment_count || 1,
            interest: debtInitial?.interest || '',
            startDate: debtInitial?.start_date || '',
            paidOff: debtInitial?.paid_off ?? false
          }}
          validationSchema={Yup.object({
            description: Yup.string().required('Digite uma descrição'),
            totalAmount: Yup.string().required('Valor total necessário'),
            installmentCount: Yup.number().required(
              'Quantidade de parcelas obrigatório'
            ),
            interest: Yup.string(),
            startDate: Yup.date().required('Data inicial é obrigatória'),
            endDate: Yup.date(),
            installmentAmount: Yup.number(),
            dueDate: Yup.date()
          })}
          onSubmit={(values, { setSubmitting, setErrors }) => {
            type DebtError = {
              description: string
              start_date: string
              installment_count: string
              total_amount: string
              interest: string
              paid_off: string
              detail: string
            }
            if (isEditing && debtInitial.id) {
              mutateDebtUpdate(
                {
                  id: debtInitial.id,
                  data: {
                    description: values.description,
                    start_date: values.startDate,
                    user: Number(userId),
                    installment_count: Number(values.installmentCount),
                    total_amount: values.totalAmount,
                    interest: values.interest,
                    paid_off: values.paidOff
                  }
                },
                {
                  onSuccess: () => {
                    setMessageSuccess('Divida atualizada.')
                    setSubmitting(false)
                    onOpenChange(false)
                    queryClient.invalidateQueries({
                      queryKey: ['/finance/debt/']
                    })
                    queryClient.invalidateQueries({
                      queryKey: ['/finance/debt-installment/']
                    })
                    setMessageSuccess('')
                    setMessageError('')
                  },
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  onError: (error: any) => {
                    const err = error as DebtError

                    setErrors({
                      description: err.description || '',
                      installmentCount: err.installment_count || '',
                      interest: err.interest || '',
                      paidOff: err.paid_off || '',
                      startDate: err.start_date || '',
                      totalAmount: err.total_amount || ''
                    })

                    if (err.detail) setMessageError(error.detail)
                  }
                }
              )
            }

            if (!isEditing) {
              mutateDebtCreate(
                {
                  data: {
                    description: values.description,
                    start_date: values.startDate,
                    user: Number(userId),
                    installment_count: Number(values.installmentCount),
                    total_amount: values.totalAmount,
                    interest: values.interest,
                    paid_off: values.paidOff
                  }
                },
                {
                  onSuccess: () => {
                    setMessageSuccess('Divida criada.')
                    setSubmitting(false)
                    onOpenChange(false)
                    queryClient.invalidateQueries({
                      queryKey: ['/finance/debt/']
                    })
                    queryClient.invalidateQueries({
                      queryKey: ['/finance/debt-installment/']
                    })
                    setMessageSuccess('')
                    setMessageError('')
                  },
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  onError: (error: any) => {
                    const err = error as DebtError

                    setErrors({
                      description: err.description || '',
                      installmentCount: err.installment_count || '',
                      interest: err.interest || '',
                      paidOff: err.paid_off || '',
                      startDate: err.start_date || '',
                      totalAmount: err.total_amount || ''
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
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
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
                <div className="flex items-start justify-center flex-col">
                  <Label htmlFor="paidOff">Dívida paga</Label>
                  <Checkbox
                    id="paidOff"
                    name="paidOff"
                    onCheckedChange={(val) => setFieldValue('paidOff', val)}
                    onBlur={handleBlur}
                    checked={values.paidOff}
                    className="bg-gray-50 mt-2"
                  />
                  <p className="text-sm text-red-500 p-1">
                    {errors.paidOff && touched.paidOff && errors.paidOff}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="totalAmount">Valor total</Label>
                  <CurrencyInput
                    id="totalAmount"
                    name="totalAmount"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.totalAmount}
                  />
                  <p className="text-sm text-red-500 p-1">
                    {errors.totalAmount &&
                      touched.totalAmount &&
                      errors.totalAmount}
                  </p>
                </div>

                <div>
                  <Label htmlFor="startDate">Data de inicio</Label>
                  <Input
                    type="date"
                    id="startDate"
                    name="startDate"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.startDate}
                    className="bg-gray-50"
                  />
                  <p className="text-sm text-red-500 p-1">
                    {errors.startDate && touched.startDate && errors.startDate}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="installmentCount">
                    Quantidade de parcelas
                  </Label>
                  <Input
                    type="number"
                    id="installmentCount"
                    name="installmentCount"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.installmentCount}
                    placeholder="Ex: 12"
                    className="bg-gray-50"
                  />
                  <p className="text-sm text-red-500 p-1">
                    {errors.installmentCount &&
                      touched.installmentCount &&
                      errors.installmentCount}
                  </p>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onOpenChange(false)}
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Voltar
                </Button>
                <Button
                  disabled={isPendingDebtCreate || isPendingDebtUpdate}
                  type="submit"
                  className="bg-gray-900 hover:bg-gray-800"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {isPendingDebtCreate || isPendingDebtUpdate
                    ? 'Salvando...'
                    : 'Salvar'}
                </Button>
              </div>
            </form>
          )}
        </Formik>
      </DialogContent>
    </Dialog>
  )
}
