"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";
import { updateMember } from "@/actions/clerk";
import { Member } from "@prisma/client";

interface EditMemberDialogProps {
    member: Member;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function EditMemberDialog({ member, open, onOpenChange }: EditMemberDialogProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        firstName: member.firstName,
        lastName: member.lastName,
        email: member.email || "",
        phone: member.phone || "",
        address: member.address || "",
        maritalStatus: member.maritalStatus,
        baptismDate: member.baptismDate
            ? new Date(member.baptismDate).toISOString().split('T')[0]
            : "",
        professionOfFaith: member.professionOfFaith,
        status: member.status,
        joinedDate: new Date(member.joinedDate).toISOString().split('T')[0],
    });

    useEffect(() => {
        setFormData({
            firstName: member.firstName,
            lastName: member.lastName,
            email: member.email || "",
            phone: member.phone || "",
            address: member.address || "",
            maritalStatus: member.maritalStatus,
            baptismDate: member.baptismDate
                ? new Date(member.baptismDate).toISOString().split('T')[0]
                : "",
            professionOfFaith: member.professionOfFaith,
            status: member.status,
            joinedDate: new Date(member.joinedDate).toISOString().split('T')[0],
        });
    }, [member]);

    async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setIsLoading(true);

        const res = await updateMember({
            id: member.id,
            ...formData,
            email: formData.email || undefined,
            phone: formData.phone || undefined,
            address: formData.address || undefined,
            baptismDate: formData.baptismDate || undefined,
        });

        setIsLoading(false);
        if (res.success) {
            onOpenChange(false);
        }
    }

    const handleChange = (field: string, value: string | boolean) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px]">
                <form onSubmit={onSubmit}>
                    <DialogHeader>
                        <DialogTitle>Edit Member</DialogTitle>
                        <DialogDescription>
                            Update member information. Click save when done.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4 max-h-[60vh] overflow-y-auto">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="firstName" className="text-right">First Name</Label>
                            <Input
                                id="firstName"
                                value={formData.firstName}
                                onChange={(e) => handleChange("firstName", e.target.value)}
                                className="col-span-3"
                                required
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="lastName" className="text-right">Last Name</Label>
                            <Input
                                id="lastName"
                                value={formData.lastName}
                                onChange={(e) => handleChange("lastName", e.target.value)}
                                className="col-span-3"
                                required
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="email" className="text-right">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                value={formData.email}
                                onChange={(e) => handleChange("email", e.target.value)}
                                className="col-span-3"
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="phone" className="text-right">Phone</Label>
                            <Input
                                id="phone"
                                type="tel"
                                value={formData.phone}
                                onChange={(e) => handleChange("phone", e.target.value)}
                                className="col-span-3"
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="address" className="text-right">Address</Label>
                            <Input
                                id="address"
                                value={formData.address}
                                onChange={(e) => handleChange("address", e.target.value)}
                                className="col-span-3"
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="joinedDate" className="text-right">Joined Date</Label>
                            <Input
                                id="joinedDate"
                                type="date"
                                value={formData.joinedDate}
                                onChange={(e) => handleChange("joinedDate", e.target.value)}
                                className="col-span-3"
                                required
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="baptismDate" className="text-right">Baptism Date</Label>
                            <Input
                                id="baptismDate"
                                type="date"
                                value={formData.baptismDate}
                                onChange={(e) => handleChange("baptismDate", e.target.value)}
                                className="col-span-3"
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="status" className="text-right">Status</Label>
                            <select
                                id="status"
                                value={formData.status}
                                onChange={(e) => handleChange("status", e.target.value)}
                                className="col-span-3 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            >
                                <option value="ACTIVE">Active</option>
                                <option value="INACTIVE">Inactive</option>
                                <option value="TRANSFERRED_OUT">Transferred Out</option>
                                <option value="TRANSFERRED_IN">Transferred In</option>
                                <option value="DECEASED">Deceased</option>
                                <option value="MISSING">Missing</option>
                            </select>
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="maritalStatus" className="text-right">Marital Status</Label>
                            <select
                                id="maritalStatus"
                                value={formData.maritalStatus}
                                onChange={(e) => handleChange("maritalStatus", e.target.value)}
                                className="col-span-3 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            >
                                <option value="SINGLE">Single</option>
                                <option value="MARRIED">Married</option>
                                <option value="WIDOWED">Widowed</option>
                                <option value="DIVORCED">Divorced</option>
                            </select>
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="professionOfFaith" className="text-right">
                                Profession of Faith
                            </Label>
                            <div className="col-span-3 flex items-center">
                                <input
                                    id="professionOfFaith"
                                    type="checkbox"
                                    checked={formData.professionOfFaith}
                                    onChange={(e) => handleChange("professionOfFaith", e.target.checked)}
                                    className="h-4 w-4 rounded border-input"
                                />
                                <span className="ml-2 text-sm text-muted-foreground">
                                    Member joined by profession of faith
                                </span>
                            </div>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                            Cancel
                        </Button>
                        <Button type="submit" disabled={isLoading}>
                            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Save Changes
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
