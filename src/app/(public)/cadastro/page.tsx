import type React from 'react'
import Link from 'next/link'

import { Card, CardContent } from '@/components/ui/card'
import { RegistrationForm } from './registrationForm'

export default function Cadastro() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">
            FinançasFácil
          </h1>
        </div>

        <Card className="bg-white">
          <CardContent className="pt-6">
            <div className="mt-4 text-center">
              <RegistrationForm />
              <Link
                href="/login"
                className="text-sm text-gray-600 hover:text-gray-900"
              >
                Já tem uma conta? Entrar
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
