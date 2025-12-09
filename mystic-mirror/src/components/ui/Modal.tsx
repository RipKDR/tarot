import * as Dialog from '@radix-ui/react-dialog'
import type { ReactNode } from 'react'
import { X } from 'lucide-react'
import clsx from 'clsx'

interface ModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  children: ReactNode
}

export function Modal({ open, onOpenChange, title, description, children }: ModalProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="mm-modal-overlay" />
        <Dialog.Content className="mm-modal">
          <div className="mm-modal-header">
            <div>
              <Dialog.Title className="mm-modal-title">{title}</Dialog.Title>
              {description && (
                <Dialog.Description className="mm-modal-description">
                  {description}
                </Dialog.Description>
              )}
            </div>
            <Dialog.Close className={clsx('mm-btn', 'mm-btn-ghost', 'mm-btn-icon')} aria-label="Close">
              <X size={18} />
            </Dialog.Close>
          </div>
          <div className="mm-modal-body">{children}</div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

