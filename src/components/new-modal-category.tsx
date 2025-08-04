import { X } from 'lucide-react'

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'

import { Category } from '@/client/schemas'
import { FormCategory } from './form-category'

export interface NewModalCategoryProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  category?: Category | null
  userId: string
  isEditing: boolean
}

export function NewModalCategory({
  open,
  onOpenChange,
  category,
  userId
}: Omit<NewModalCategoryProps, 'isEditing'>) {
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
        </DialogHeader>
        <FormCategory
          onOpenChange={onOpenChange}
          userId={userId}
          category={category}
          isEditing={isEditing}
        />
      </DialogContent>
    </Dialog>
  )
}
