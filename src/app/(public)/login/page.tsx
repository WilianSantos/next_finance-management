import Link from 'next/link'
import { DollarSign } from 'lucide-react'

import { Card, CardContent } from '@/components/ui/card'
import { LoginForm } from './LoginForm'

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <Card className="bg-white">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center mb-6">
              <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center mb-4">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">
                FinançasFácil
              </h1>
            </div>

            <LoginForm />

            <div className="mt-4 text-center">
              <Link
                href="/cadastro"
                className="text-sm text-gray-600 hover:text-gray-900"
              >
                Ainda não tem uma conta? Cadastre-se
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
