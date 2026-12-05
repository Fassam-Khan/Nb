"use client"
import React, { useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import "@/app/globals.css"
import {
    AlertDialog,
    AlertDialogAction,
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

const initialForm = {
    country: "Pakistan",
    firstName: "",
    lastName: "",
    company: "",
    address: "",
    apartment: "",
    city: "",
    province: "",
    postalCode: "",
    phone: "",
    isDefault: false,
}

const AddAddress = ({ onSuccess, user }) => {
    const [open, setOpen] = useState(false)
    const [form, setForm] = useState(initialForm)
    const [errors, setErrors] = useState({})
    const [saving, setSaving] = useState(false)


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
            
            const res = await axios.post("/api/address", {
                ...form,
            })
            toast.success("Address added!")
            onSuccess?.(res.data)
            setForm(initialForm)
            setOpen(false)
        } catch (error) {
            toast.error(error.response?.data?.message || "Something went wrong")
        } finally {
            setSaving(false)
        }
    }

    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogTrigger
                render={
                    <button className='cursor-pointer text-blue-500 flex justify-center items-center border rounded-md px-2 py-1'>
                        Add
                    </button>
                }
            />

            <AlertDialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
                <AlertDialogHeader className="w-full">
                    <div className="flex w-full items-center justify-between">
                        <AlertDialogTitle>Add address</AlertDialogTitle>
                        <button
                            type="button"
                            onClick={() => setOpen(false)}
                            className="text-sm font-normal text-gray-500 cursor-pointer"
                        >
                            Close
                        </button>
                    </div>
                    <AlertDialogDescription>
                        Enter your delivery address details.
                    </AlertDialogDescription>
                </AlertDialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">

                    {/* Country */}
                    <div className="space-y-1.5">
                        <Label htmlFor="country">Country/Region</Label>
                        <Input id="country" name="country" value={form.country} onChange={handleChange} />
                    </div>

                    {/* Name */}
                    <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                            <Label htmlFor="firstName">First name</Label>
                            <Input id="firstName" name="firstName" value={form.firstName} onChange={handleChange} />
                            {errors.firstName && <p className="text-xs text-red-500">{errors.firstName}</p>}
                        </div>
                        <div className="space-y-1.5">
                            <Label htmlFor="lastName">Last name</Label>
                            <Input id="lastName" name="lastName" value={form.lastName} onChange={handleChange} />
                            {errors.lastName && <p className="text-xs text-red-500">{errors.lastName}</p>}
                        </div>
                    </div>

                    {/* Company */}
                    <div className="space-y-1.5">
                        <Label htmlFor="company">Company (optional)</Label>
                        <Input id="company" name="company" value={form.company} onChange={handleChange} />
                    </div>

                    {/* Address */}
                    <div className="space-y-1.5">
                        <Label htmlFor="address">Address</Label>
                        <Input id="address" name="address" value={form.address} onChange={handleChange} />
                        {errors.address && <p className="text-xs text-red-500">{errors.address}</p>}
                    </div>

                    {/* Apartment */}
                    <div className="space-y-1.5">
                        <Label htmlFor="apartment">Apartment, suite, etc. (optional)</Label>
                        <Input id="apartment" name="apartment" value={form.apartment} onChange={handleChange} />
                    </div>

                    {/* City / Province / Postal */}
                    <div className="grid grid-cols-3 gap-3">
                        <div className="space-y-1.5">
                            <Label htmlFor="city">City</Label>
                            <Input id="city" name="city" value={form.city} onChange={handleChange} />
                            {errors.city && <p className="text-xs text-red-500">{errors.city}</p>}
                        </div>
                        <div className="space-y-1.5">
                            <Label htmlFor="province">Province</Label>
                            <Input id="province" name="province" value={form.province} onChange={handleChange} />
                        </div>
                        <div className="space-y-1.5">
                            <Label htmlFor="postalCode">Postal code</Label>
                            <Input id="postalCode" name="postalCode" value={form.postalCode} onChange={handleChange} />
                        </div>
                    </div>

                    {/* Phone */}
                    <div className="space-y-1.5">
                        <Label htmlFor="phone">Phone</Label>
                        <Input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} />
                        {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
                    </div>

                    {/* Default */}
                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="isDefault"
                            checked={form.isDefault}
                            onCheckedChange={(checked) =>
                                setForm((prev) => ({ ...prev, isDefault: !!checked }))
                            }
                        />
                        <Label htmlFor="isDefault" className="font-normal">
                            This is my default address
                        </Label>
                    </div>

                    <AlertDialogFooter className="pt-2">
                        <AlertDialogCancel type="button" disabled={saving}>
                            Cancel
                        </AlertDialogCancel>
                        <Button type="submit" disabled={saving}>
                            {saving ? "Saving..." : "Save"}
                        </Button>
                    </AlertDialogFooter>
                </form>
            </AlertDialogContent>
        </AlertDialog>
    )
}

export default AddAddress