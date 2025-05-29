'use client'

import { Formik } from 'formik'
import * as Yup from 'yup'
import { useState } from 'react'
import { X } from 'lucide-react'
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'

import { Category, CategoryType } from '@/client/schemas'
import {
  useFinanceCategoryCreate,
  useFinanceCategoryPartialUpdate
} from '@/client/finance/finance'
import { toTitleCase } from '@/lib/utils'

interface NovaCategoriaModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  category?: Category | null
  userId: string
}

export function NewModalCategory({
  open,
  onOpenChange,
  category,
  userId
}: NovaCategoriaModalProps) {
  const [messageSuccess, setMessageSuccess] = useState('')
  const [messageError, setMessageError] = useState('')
  const { mutate: mutateCategoryCreate, isPending: isPendingCreate } =
    useFinanceCategoryCreate()
  const { mutate: mutateCategoryUpdate, isPending: isPendingUpdate } =
    useFinanceCategoryPartialUpdate()

  const queryClient = useQueryClient()

  const isEditing = !!category

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>
              {isEditing ? 'Editar Categoria' : 'Adicionar Categoria'}
            </DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onOpenChange(false)}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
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
            name: category?.name || '',
            type: category?.type || ''
          }}
          validationSchema={Yup.object({
            name: Yup.string().required('Campo obrigatório'),
            type: Yup.string().required('Campo obrigatório')
          })}
          onSubmit={(values, { setSubmitting, setErrors }) => {
            if (isEditing && category.id) {
              mutateCategoryUpdate(
                {
                  id: category.id,
                  data: {
                    name: toTitleCase(values.name),
                    type: values.type as CategoryType,
                    user: category.user
                  }
                },
                {
                  onSuccess: () => {
                    setMessageSuccess('Categoria atualizada.')

                    queryClient.invalidateQueries({
                      queryKey: ['/finance/category/']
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
                    const err = error as {
                      name: string
                      type: string
                      non_field_errors: string
                      detail: string
                    }

                    setErrors({
                      name: err.name || '',
                      type: err.type || ''
                    })

                    if (err.detail || err.non_field_errors)
                      setMessageError(`${error.detail}`)
                    if (err.non_field_errors)
                      setMessageError(
                        'Você já tem uma categoria com esse nome e tipo'
                      )
                  }
                }
              )
            }
            if (!isEditing) {
              mutateCategoryCreate(
                {
                  data: {
                    name: toTitleCase(values.name),
                    type: values.type as CategoryType,
                    user: Number(userId)
                  }
                },
                {
                  onSuccess: () => {
                    setMessageSuccess('Categoria criada.')

                    queryClient.invalidateQueries({
                      queryKey: ['/finance/category/']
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
                    const err = error as {
                      name: string
                      type: string
                      non_field_errors: string
                      detail: string
                    }

                    setErrors({
                      name: err.name || '',
                      type: err.type || ''
                    })

                    if (err.detail || err.non_field_errors)
                      setMessageError(`${error.detail}`)
                    if (err.non_field_errors)
                      setMessageError(
                        'Você já tem uma categoria com esse nome e tipo'
                      )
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
            /* and other goodies */
          }) => (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name">Nome da categoria</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Ex: Transporte"
                  required
                  className="bg-white border-gray-300"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.name}
                />
                <p className="text-sm text-red-500 p-1">
                  {errors.name && touched.name && errors.name}
                </p>
              </div>

              <div>
                <Label htmlFor="tipo">Tipo da categoria</Label>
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
                    <SelectItem value="both">Ambos</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-sm text-red-500 p-1">
                  {errors.type && touched.type && errors.type}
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
                  disabled={isPendingCreate || isPendingUpdate}
                  type="submit"
                  className="bg-gray-900 hover:bg-gray-800"
                >
                  {isPendingCreate || isPendingUpdate ? 'Salvando' : 'Salvar'}
                </Button>
              </div>
            </form>
          )}
        </Formik>
      </DialogContent>
    </Dialog>
  )
}
