"use client"

import { useState, useTransition } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { captureLead } from "@/app/actions/leads"

export function ReserveDialog({
  slug,
  productId,
  productName,
  accent,
  disabled,
}: {
  slug: string
  productId: string
  productName: string
  accent: string
  disabled?: boolean
}) {
  const [open, setOpen] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()

  function onSubmit(formData: FormData) {
    setError(null)
    startTransition(async () => {
      const res = await captureLead(formData)
      if (res.ok) setDone(true)
      else setError(res.error ?? "Something went wrong.")
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <button
            disabled={disabled}
            className="mt-4 w-full rounded-full px-4 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
            style={{ backgroundColor: accent }}
          />
        }
      >
        {disabled ? "Reserved" : "Reserve / Inquire"}
      </DialogTrigger>
      <DialogContent>
        {done ? (
          <div className="py-4 text-center">
            <DialogTitle className="font-heading text-xl">You&apos;re on the list!</DialogTitle>
            <p className="mt-2 text-sm text-muted-foreground">
              We received your inquiry for {productName} and sent you a confirmation. We&apos;ll be in touch shortly.
            </p>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="font-heading">Reserve {productName}</DialogTitle>
              <DialogDescription>
                Drop your details and we&apos;ll reach out. No payment due now.
              </DialogDescription>
            </DialogHeader>
            <form action={onSubmit} className="grid gap-4">
              <input type="hidden" name="slug" value={slug} />
              <input type="hidden" name="productId" value={productId} />
              <div className="grid gap-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" name="name" placeholder="Your name" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" placeholder="you@example.com" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" name="phone" placeholder="(555) 000-0000" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" name="message" placeholder={`I'm interested in ${productName}...`} />
              </div>
              {error && <p className="text-sm text-red-600">{error}</p>}
              <button
                type="submit"
                disabled={pending}
                className="rounded-full px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
                style={{ backgroundColor: accent }}
              >
                {pending ? "Sending..." : "Send inquiry"}
              </button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
