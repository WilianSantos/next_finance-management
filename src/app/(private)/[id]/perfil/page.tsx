'use client'

import type React from 'react'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Image from 'next/image'

export default function Perfil() {
  const [userData, setUserData] = useState({
    username: 'seu usuário',
    email: 'seu@email.com',
    nome: 'Seu nome',
    sobrenome: 'Seu sobrenome'
  })

  const [senhaData, setSenhaData] = useState({
    senhaAtual: '',
    novaSenha: '',
    confirmarSenha: ''
  })

  const handleUserDataChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setUserData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSenhaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setSenhaData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSalvarAlteracoes = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Dados atualizados:', userData)
    // Implementar lógica para salvar alterações
  }

  const handleAtualizarSenha = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Senha atualizada:', senhaData)
    // Implementar lógica para atualizar senha
    setSenhaData({
      senhaAtual: '',
      novaSenha: '',
      confirmarSenha: ''
    })
  }

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <Card className="bg-white">
        <CardContent className="pt-6 pb-8 px-6">
          <div className="flex flex-col items-center mb-6">
            <div className="w-24 h-24 mb-4">
              <Image
                src="/placeholder.svg?height=96&width=96"
                alt="Avatar do usuário"
                width={96}
                height={96}
                className="rounded-full"
              />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">
              Perfil do Usuário
            </h2>
            <p className="text-sm text-gray-600">
              Gerencie suas informações pessoais
            </p>
          </div>

          <form onSubmit={handleSalvarAlteracoes} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="username"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Username
                </label>
                <Input
                  id="username"
                  name="username"
                  value={userData.username}
                  onChange={handleUserDataChange}
                  className="bg-white border-gray-300"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Email
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={userData.email}
                  onChange={handleUserDataChange}
                  className="bg-white border-gray-300"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="nome"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Nome
                </label>
                <Input
                  id="nome"
                  name="nome"
                  value={userData.nome}
                  onChange={handleUserDataChange}
                  className="bg-white border-gray-300"
                />
              </div>
              <div>
                <label
                  htmlFor="sobrenome"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Sobrenome
                </label>
                <Input
                  id="sobrenome"
                  name="sobrenome"
                  value={userData.sobrenome}
                  onChange={handleUserDataChange}
                  className="bg-white border-gray-300"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <Button type="submit" className="bg-gray-900 hover:bg-gray-800">
                Salvar alterações
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="bg-white">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Alterar Senha</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAtualizarSenha} className="space-y-4">
            <div>
              <label
                htmlFor="senhaAtual"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Senha atual
              </label>
              <Input
                id="senhaAtual"
                name="senhaAtual"
                type="password"
                value={senhaData.senhaAtual}
                onChange={handleSenhaChange}
                placeholder="Digite sua senha atual"
                className="bg-white border-gray-300"
              />
            </div>

            <div>
              <label
                htmlFor="novaSenha"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Nova senha
              </label>
              <Input
                id="novaSenha"
                name="novaSenha"
                type="password"
                value={senhaData.novaSenha}
                onChange={handleSenhaChange}
                placeholder="Digite a nova senha"
                className="bg-white border-gray-300"
              />
            </div>

            <div>
              <label
                htmlFor="confirmarSenha"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Confirmar nova senha
              </label>
              <Input
                id="confirmarSenha"
                name="confirmarSenha"
                type="password"
                value={senhaData.confirmarSenha}
                onChange={handleSenhaChange}
                placeholder="Confirme a nova senha"
                className="bg-white border-gray-300"
              />
            </div>

            <div className="flex justify-end">
              <Button type="submit" className="bg-gray-900 hover:bg-gray-800">
                Atualizar senha
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
