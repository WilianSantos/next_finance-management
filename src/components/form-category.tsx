'use client'

import { Formik } from 'formik'
import * as Yup from 'yup'
import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

import {
  useFinanceCategoryCreate,
  useFinanceCategoryPartialUpdate
} from '@/client/finance/finance'
import { toTitleCase } from '@/lib/utils'
import { NewModalCategoryProps } from './new-modal-category'
import { Button } from './ui/button'

export function FormCategory({
  onOpenChange,
  userId,
  category,
  isEditing
}: Omit<NewModalCategoryProps, 'open'>) {
  const [messageSuccess, setMessageSuccess] = useState('')
  const [messageError, setMessageError] = useState('')
  const { mutate: mutateCategoryCreate, isPending: isPendingCreate } =
    useFinanceCategoryCreate()
  const { mutate: mutateCategoryUpdate, isPending: isPendingUpdate } =
    useFinanceCategoryPartialUpdate()

  const queryClient = useQueryClient()
  return (
    <Formik
      initialValues={{
        name: category?.name || ''
      }}
      validationSchema={Yup.object({
        name: Yup.string().required('Campo obrigatório'),
        type: Yup.string().required('Campo obrigatório')
      })}
      onSubmit={(values, { setSubmitting, setErrors }) => {
        if (isEditing && category && category.id) {
          mutateCategoryUpdate(
            {
              id: category.id,
              data: {
                name: toTitleCase(values.name),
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
                  non_field_errors: string
                  detail: string
                }

                setErrors({
                  name: err.name || ''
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
                  non_field_errors: string
                  detail: string
                }

                setErrors({
                  name: err.name || ''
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
        handleSubmit
        /* and other goodies */
      }) => (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <div className="text-sm text-green-600">
              <p>{messageSuccess}</p>
            </div>
            <div className="text-sm text-red-600">
              <p>{messageError}</p>
            </div>
          </div>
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
  )
}
