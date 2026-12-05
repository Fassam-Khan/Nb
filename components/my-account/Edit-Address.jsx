"use client"
import React, { useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { Pencil } from 'lucide-react'
import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"

// Address document se sirf wo fields jo form mein chahiye
const toFormState = (address) => ({
    country: address.country || "Pakistan",
    firstName: address.firstName || "",
    lastName: address.lastName || "",
    company: address.company || "",
    address: address.address || "",
    apartment: address.apartment || "",
    city: address.city || "",
    province: address.province || "",
    postalCode: address.postalCode || "",
    phone: address.phone || "",
    isDefault: !!address.isDefault,
})

const EditAddress = ({ address, onSuccess }) => {
    const [open, setOpen] = useState(false)
    const [form, setForm] = useState(() => toFormState(address))
    const [errors, setErrors] = useState({})
    const [saving, setSaving] = useState(false)

    // Jab bhi modal khule, form ko latest address se reset karo
    // (taake pichli cancel ki hui edits wapas na dikhein)
    const handleOpenChange = (value) => {
        if (value) {
            setForm(toFormState(address))
            setErrors({})
        }
        setOpen(value)
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm((prev) => ({ ...prev, [name]: value }))
        setErrors((prev) => ({ ...prev, [name]: "" }))
    }

    const validate = () => {
        const newErrors = {}
        if (!form.firstName.trim()) newErrors.firstName = "First name is required"
        if (!form.lastName.trim()) newErrors.lastName = "Last name is required"
        if (!form.address.trim()) newErrors.address = "Address is required"
        if (!form.city.trim()) newErrors.city = "City is required"
        if (!form.phone.trim()) newErrors.phone = "Phone is required"
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!validate() || saving) return

        setSaving(true)
        try {
            const res = await axios.put(`/api/address/${address._id}`, form)
            toast.success("Address updated!")
            onSuccess?.(res.data)
            setOpen(false)
        } catch (error) {
            toast.error(error.response?.data?.message || "Something went wrong")
        } finally {
            setSaving(false)
        }
    }

    return (
        <AlertDialog open={open} onOpenChange={handleOpenChange}>
            <AlertDialogTrigger
                render={
                    <button
                        type="button"
                        className='cursor-pointer text-blue-500 flex justify-center items-center border rounded-md px-2 py-1 gap-1 text-sm'
                    >
                        <Pencil className='w-3 h-3' />
                        Edit
                    </button>
                }
            />

            <AlertDialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
                <AlertDialogHeader className="w-full">
                    <div className="flex w-full items-center justify-between">
                        <AlertDialogTitle>Edit address</AlertDialogTitle>
                        <button
                            type="button"
                            onClick={() => setOpen(false)}
                            className="text-sm font-normal text-gray-500 cursor-pointer"
                        >
                            Close
                        </button>
                    </div>
                    <AlertDialogDescription>
                        Update your delivery address details.
                    </AlertDialogDescription>
                </AlertDialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">

                    {/* Country */}
                    <div className="space-y-1.5">
                        <Label htmlFor={`country-${address._id}`}>Country/Region</Label>
                        <Input id={`country-${address._id}`} name="country" value={form.country} onChange={handleChange} />
                    </div>

                    {/* Name */}
                    <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                            <Label htmlFor={`firstName-${address._id}`}>First name</Label>
                            <Input id={`firstName-${address._id}`} name="firstName" value={form.firstName} onChange={handleChange} />
                            {errors.firstName && <p className="text-xs text-red-500">{errors.firstName}</p>}
                        </div>
                        <div className="space-y-1.5">
                            <Label htmlFor={`lastName-${address._id}`}>Last name</Label>
                            <Input id={`lastName-${address._id}`} name="lastName" value={form.lastName} onChange={handleChange} />
                            {errors.lastName && <p className="text-xs text-red-500">{errors.lastName}</p>}
                        </div>
                    </div>

                    {/* Company */}
                    <div className="space-y-1.5">
                        <Label htmlFor={`company-${address._id}`}>Company (optional)</Label>
                        <Input id={`company-${address._id}`} name="company" value={form.company} onChange={handleChange} />
                    </div>

                    {/* Address */}
                    <div className="space-y-1.5">
                        <Label htmlFor={`address-${address._id}`}>Address</Label>
                        <Input id={`address-${address._id}`} name="address" value={form.address} onChange={handleChange} />
                        {errors.address && <p className="text-xs text-red-500">{errors.address}</p>}
                    </div>

                    {/* Apartment */}
                    <div className="space-y-1.5">
                        <Label htmlFor={`apartment-${address._id}`}>Apartment, suite, etc. (optional)</Label>
                        <Input id={`apartment-${address._id}`} name="apartment" value={form.apartment} onChange={handleChange} />
                    </div>

                    {/* City / Province / Postal */}
                    <div className="grid grid-cols-3 gap-3">
                        <div className="space-y-1.5">
                            <Label htmlFor={`city-${address._id}`}>City</Label>
                            <Input id={`city-${address._id}`} name="city" value={form.city} onChange={handleChange} />
                            {errors.city && <p className="text-xs text-red-500">{errors.city}</p>}
                        </div>
                        <div className="space-y-1.5">
                            <Label htmlFor={`province-${address._id}`}>Province</Label>
                            <Input id={`province-${address._id}`} name="province" value={form.province} onChange={handleChange} />
                        </div>
                        <div className="space-y-1.5">
                            <Label htmlFor={`postalCode-${address._id}`}>Postal code</Label>
                            <Input id={`postalCode-${address._id}`} name="postalCode" value={form.postalCode} onChange={handleChange} />
                        </div>
                    </div>

                    {/* Phone */}
                    <div className="space-y-1.5">
                        <Label htmlFor={`phone-${address._id}`}>Phone</Label>
                        <Input id={`phone-${address._id}`} name="phone" type="tel" value={form.phone} onChange={handleChange} />
                        {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
                    </div>

                    {/* Default */}
                    <div className="flex items-center gap-2">
                        <Checkbox
                            id={`isDefault-${address._id}`}
                            checked={form.isDefault}
                            disabled={address.isDefault} // default ko yahan se un-default nahi kar sakte
                            onCheckedChange={(checked) =>
                                setForm((prev) => ({ ...prev, isDefault: !!checked }))
                            }
                        />
                        <Label htmlFor={`isDefault-${address._id}`} className="font-normal">
                            This is my default address
                        </Label>
                    </div>

                    <AlertDialogFooter className="pt-2">
                        <AlertDialogCancel type="button" disabled={saving}>
                            Cancel
                        </AlertDialogCancel>
                        <Button type="submit" disabled={saving}>
                            {saving ? "Saving..." : "Save changes"}
                        </Button>
                    </AlertDialogFooter>
                </form>
            </AlertDialogContent>
        </AlertDialog>
    )
}

export default EditAddress