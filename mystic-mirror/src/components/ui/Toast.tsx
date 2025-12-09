import * as ToastPrimitive from '@radix-ui/react-toast'
import { useState } from 'react'
import type { ReactNode } from 'react'
import { X } from 'lucide-react'
import clsx from 'clsx'

interface ToastProps {
  title: string
  description?: string
}

export function ToastDemo({ title, description }: ToastProps) {
  const [open, setOpen] = useState(true)
  return (
    <ToastPrimitive.Provider swipeDirection="right">
      <ToastPrimitive.Root className="mm-toast" open={open} onOpenChange={setOpen}>
        <div className="mm-toast-content">
          <div>
            <ToastPrimitive.Title className="mm-toast-title">{title}</ToastPrimitive.Title>
            {description && (
              <ToastPrimitive.Description className="mm-toast-description">
                {description}
              </ToastPrimitive.Description>
            )}
          </div>
          <ToastPrimitive.Close className={clsx('mm-btn', 'mm-btn-ghost', 'mm-btn-icon')}>
            <X size={16} />
          </ToastPrimitive.Close>
        </div>
      </ToastPrimitive.Root>
      <ToastPrimitive.Viewport className="mm-toast-viewport" />
    </ToastPrimitive.Provider>
  )
}

interface ToastProviderProps {
  children: ReactNode
}

export function ToastProvider({ children }: ToastProviderProps) {
  return <ToastPrimitive.Provider swipeDirection="right">{children}</ToastPrimitive.Provider>
}

