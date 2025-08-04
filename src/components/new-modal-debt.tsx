import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog'
import { FormDebt } from './form-debt'

import { Debt } from '@/client/schemas'

export interface NewModalDebtProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  userId: string
  debtInitial?: Debt | null
  isEditing: boolean
}

export function NewModalDebt({
  open,
  onOpenChange,
  userId,
  debtInitial
}: Omit<NewModalDebtProps, 'isEditing'>) {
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
        </DialogHeader>
        <FormDebt
          onOpenChange={onOpenChange}
          userId={userId}
          debtInitial={debtInitial}
          isEditing={isEditing}
        />
      </DialogContent>
    </Dialog>
  )
}
