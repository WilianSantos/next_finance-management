'use client'

import { use, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import {
  Plus,
  DollarSign,
  ArrowUpDown,
  Edit,
  Trash2,
  ArrowDown,
  ArrowUp
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { NewModalCategory } from '@/components/new-modal-category'

import {
  useFinanceCategoryDelete,
  useFinanceCategoryList
} from '@/client/finance/finance'
import { Category } from '@/client/schemas'

export default function Categorias({ params }: { params: { id: string } }) {
  const [modalOpen, setModalOpen] = useState(false)
  const [categoryEditing, setCategoryEditing] = useState<Category | null>(null)

  const queryClient = useQueryClient()

  const { id } = use(params)

  const { data } = useFinanceCategoryList({ search: id })
  const { mutate } = useFinanceCategoryDelete()

  const categories = data

  const handleEditCategory = (category: Category) => {
    setCategoryEditing(category)
    setModalOpen(true)
  }

  const handleDeleteCategory = (categoryId: number | undefined) => {
    if (categoryId) {
      mutate(
        { id: categoryId },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({
              queryKey: ['/finance/category/']
            })
          }
        }
      )
    }
  }

  const handleNewCategory = () => {
    setCategoryEditing(null)
    setModalOpen(true)
  }

  const handleModalClose = (open: boolean) => {
    setModalOpen(open)
    if (!open) {
      setCategoryEditing(null)
    }
  }

  const getDisplayType = (type: string) => {
    if (type === 'income' || type === 'Income') return 'Receita'
    if (type === 'expense' || type === 'Expense') return 'Despesa'
    if (type === 'both' || type === 'Both') return 'Ambos'
  }

  const getIconType = (type: string) => {
    if (type === 'income' || type === 'Income')
      return <ArrowUp className="w-3 h-3 text-green-600" />
    if (type === 'expense' || type === 'Expense')
      return <ArrowDown className="w-3 h-3 text-red-600" />
    if (type === 'both' || type === 'Both')
      return <ArrowUpDown className="w-3 h-3 text-blue-600" />

    return null
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">
          Gerenciar Categorias
        </h1>

        {/* Lista de Categorias */}
        <div className="space-y-3">
          {categories && categories.length > 0 ? (
            categories.map((category) => {
              return (
                <Card key={category.id} className="bg-white">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                          <DollarSign className="w-5 h-5 text-gray-600" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">
                            {category.name}
                          </div>
                          <div className="flex items-center gap-1 text-sm text-gray-600">
                            {getIconType(category.type)}
                            <span>{getDisplayType(category.type)}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditCategory(category)}
                          className="text-gray-600 hover:text-gray-900"
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-gray-600 hover:text-red-600"
                          onClick={() => handleDeleteCategory(category.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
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

      {/* Botão Nova Categoria */}
      <Button
        onClick={handleNewCategory}
        className="fixed bottom-6 right-6 rounded-full bg-gray-900 hover:bg-gray-800 text-white px-6 py-3 shadow-lg"
      >
        <Plus className="w-5 h-5 mr-2" />
        Nova Categoria
      </Button>

      <NewModalCategory
        open={modalOpen}
        onOpenChange={handleModalClose}
        category={categoryEditing}
        userId={id}
      />
    </div>
  )
}
