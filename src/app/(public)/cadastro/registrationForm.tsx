'use client'

import { useRouter } from 'next/navigation'
import { Formik } from 'formik'
import * as Yup from 'yup'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

import { useFinanceUserCreate } from '@/client/finance/finance'

export function RegistrationForm() {
  const [messageError, setMessageError] = useState('')
  const router = useRouter()
  const { mutate, isPending } = useFinanceUserCreate()

  return (
    <Formik
      initialValues={{
        username: '',
        password: '',
        confirmPassword: '',
        firstName: '',
        lastName: '',
        email: ''
      }}
      validationSchema={Yup.object({
        username: Yup.string()
          .matches(/^[\w.@+-]+$/, 'Formato inválido')
          .max(150)
          .required('Usuário é obrigatório'),
        password: Yup.string().required('Senha é obrigatório'),
        confirmPassword: Yup.string()
          .required('Confirmação da senha é obrigatória')
          .oneOf([Yup.ref('password')], 'As senhas não coincidem'),
        firstName: Yup.string().required('Campo obrigatório'),
        lastName: Yup.string().required('Campo obrigatório'),
        email: Yup.string().email().required('Campo obrigatório')
      })}
      onSubmit={(values, { setSubmitting, setErrors }) => {
        mutate(
          {
            data: {
              first_name: values.firstName,
              last_name: values.lastName,
              email: values.email,
              username: values.username,
              password: values.password
            }
          },
          {
            onSuccess: () => {
              router.push('/login')
              alert('Cadastro realizado. Faça o login com usuário e senha.')
              setSubmitting(false)
            },
            onError: (error) => {
              const err = error as {
                first_name: string
                last_name: string
                email: string
                username: string
                password: string
                detail: string
              }

              setErrors({
                firstName: err.first_name || '',
                lastName: err.last_name || '',
                email: err.email || '',
                username: err.username || '',
                password: err.password || ''
              })

              if (err.detail) setMessageError(`${err.detail}`)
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
      }) => (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="text-sm text-red-500 mb-4">
            <p>{messageError}</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Input
                name="firstName"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.firstName}
                placeholder="Nome"
                required
                className="bg-white border-gray-300"
              />
              <p className="text-sm text-red-500 p-1">
                {errors.firstName && touched.firstName && errors.firstName}
              </p>
            </div>
            <div>
              <Input
                name="lastName"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.lastName}
                placeholder="Sobrenome"
                required
                className="bg-white border-gray-300"
              />
              <p className="text-sm text-red-500 p-1">
                {errors.lastName && touched.lastName && errors.lastName}
              </p>
            </div>
          </div>

          <div>
            <Input
              name="email"
              type="email"
              onBlur={handleBlur}
              value={values.email}
              onChange={handleChange}
              placeholder="Email"
              required
              className="bg-white border-gray-300"
            />
            <p className="text-sm text-red-500 p-1">
              {errors.email && touched.email && errors.email}
            </p>
          </div>

          <div>
            <Input
              name="username"
              onBlur={handleBlur}
              value={values.username}
              onChange={handleChange}
              placeholder="Username"
              required
              className="bg-white border-gray-300"
            />
            <p className="text-sm text-red-500 p-1">
              {errors.username && touched.username && errors.username}
            </p>
          </div>

          <div>
            <Input
              name="password"
              type="password"
              onBlur={handleBlur}
              value={values.password}
              onChange={handleChange}
              placeholder="Senha"
              required
              className="bg-white border-gray-300"
            />
            <p className="text-sm text-red-500 p-1">
              {errors.password && touched.password && errors.password}
            </p>
          </div>

          <div>
            <Input
              name="confirmPassword"
              type="password"
              onBlur={handleBlur}
              value={values.confirmPassword}
              onChange={handleChange}
              placeholder="Confirmar senha"
              required
              className="bg-white border-gray-300"
            />
            <p className="text-sm text-red-500 p-1">
              {errors.confirmPassword &&
                touched.confirmPassword &&
                errors.confirmPassword}
            </p>
          </div>

          <div>
            <Button
              type="submit"
              className="w-full bg-gray-900 hover:bg-gray-800"
              disabled={isPending}
            >
              {isPending ? 'Criando conta...' : 'Criar conta'}
            </Button>
          </div>
        </form>
      )}
    </Formik>
  )
}
