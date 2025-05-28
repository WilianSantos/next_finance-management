'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { LogIn } from 'lucide-react'
import { Formik } from 'formik'
import * as Yup from 'yup'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'

import { useTokenCreate } from '@/client/token/token'
import { useState } from 'react'

export function LoginForm() {
  const router = useRouter()
  const [messageError, setMessageError] = useState('')
  const { mutate, isPending } = useTokenCreate()

  return (
    <Formik
      initialValues={{ username: '', password: '' }}
      validationSchema={Yup.object({
        username: Yup.string().required('Campo obrigatório'),
        password: Yup.string().required('Campo obrigatório')
      })}
      onSubmit={(values, { setSubmitting, setErrors }) => {
        mutate(
          {
            data: {
              username: values.username,
              password: values.password
            }
          },
          {
            onSuccess: (data) => {
              const userId = data.user_id
              console.log('ID', userId)
              if (userId) {
                router.push(`/${userId}`)
                setSubmitting(false)
              }
            },
            onError: (error) => {
              const err = error as {
                username: string
                password: string
                detail: string
              }

              setErrors({
                password: err.password || '',
                username: err.username || ''
              })

              if (err.detail) setMessageError(err.detail)
            }
          }
        )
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
          <div className="text-sm text-red-500 mb-4">
            <p>{messageError}</p>
          </div>
          <div>
            <label
              htmlFor="username"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Usuário
            </label>
            <Input
              id="username"
              name="username"
              placeholder="Digite seu usuário"
              required
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.username}
            />
            <p className="text-sm text-red-500 p-1">
              {errors.username && touched.username && errors.username}
            </p>
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Senha
            </label>
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="Digite sua senha"
              required
              className="bg-white border-gray-300"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.password}
            />
            <p className="text-sm text-red-500 p-1">
              {errors.password && touched.password && errors.password}
            </p>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Checkbox id="lembrarMe" className="mr-2" />
              <label htmlFor="lembrarMe" className="text-sm text-gray-600">
                Lembrar-me
              </label>
            </div>
            <Link
              href="/esqueci-senha"
              className="text-sm text-gray-600 hover:text-gray-900"
            >
              Esqueci minha senha
            </Link>
          </div>

          <div>
            <Button
              type="submit"
              className="w-full bg-gray-900 hover:bg-gray-800"
              disabled={isPending}
            >
              <LogIn className="w-4 h-4 mr-2" />
              {isPending ? 'Entrando...' : 'Entrar'}
            </Button>
          </div>
        </form>
      )}
    </Formik>
  )
}
