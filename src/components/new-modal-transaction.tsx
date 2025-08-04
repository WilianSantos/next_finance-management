import { X } from 'lucide-react'

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { FormTransaction } from './form-transaction'

import { Transaction } from '@/client/schemas'

export interface newModalTransactionProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  transactionInitial?: Transaction | null
  userId: string
  isEditing: boolean
}

export function NewModalTransaction({
  open,
  onOpenChange,
  transactionInitial,
  userId
}: Omit<newModalTransactionProps, 'isEditing'>) {
  const isEditing = !!transactionInitial
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>Nova Transação</DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onOpenChange(false)}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogHeader>

        <FormTransaction
          isEditing={isEditing}
          onOpenChange={onOpenChange}
          userId={userId}
          transactionInitial={transactionInitial}
        />
      </DialogContent>
    </Dialog>
  )
}
