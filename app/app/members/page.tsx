'use client';

import { useState } from 'react';
import DataTable from '@/components/shared/DataTable';
import { mockMembers } from '@/lib/dummy-data';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Edit, Trash2, Mail, User } from 'lucide-react';
import { z } from 'zod';
import { baseMemberFormSchema } from '@/app/app/members/utils/memberFormSchema';

export default function MembersPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    role: '',
    propertyLink: '',
    userLevel: 1
  });
  const [errors, setErrors] = useState<z.ZodIssue[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors([]);

    try {
      let currentSchema = baseMemberFormSchema;

      const finalSchema = currentSchema.refine((data) => data.password === data.confirmPassword, {
        message: "Passwords don't match.",
        path: ['confirmPassword'],
      });

      finalSchema.parse(formData);

      console.log('Form submitted:', formData);
      setIsDialogOpen(false);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: '',
        name: '',
        role: '',
        propertyLink: '',
        userLevel: 1
      });

    } catch (error) {
      if (error instanceof z.ZodError) {
        console.error('Validation errors:', error.errors);
        setErrors(error.errors);
      } else {
        console.error('Unexpected error:', error);
      }
    }
  };

  const handleRoleChange = (role: string) => {
    let userLevel;
    switch (role) {
      case 'staff':
        userLevel = 0;
        break;
      case 'hotelManager':
        userLevel = 1;
        break;
      case 'brandManager':
        userLevel = 2;
        break;
      case 'groupManager':
        userLevel = 3;
        break;
      case 'superAdmin':
        userLevel = 4;
        break;
      default:
        userLevel = 1;
    }
    setFormData({ ...formData, role, userLevel, name: '', propertyLink: '' });
  };

  const getErrorMessage = (fieldPath: string) => {
    const error = errors.find(err => err.path.join('.') === fieldPath);
    return error ? error.message : null;
  };

  const columns = [
    {
      key: 'name',
      header: 'Member',
      width: 'w-64',
      render: (_: any, row: any) => (
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <User className="h-5 w-5 text-blue-600" />
          </div>
          <div>
            <p className="font-medium text-gray-900">
              {row.firstName} {row.lastName}
            </p>
            <p className="text-sm text-gray-500 flex items-center">
              <Mail className="h-3 w-3 mr-1" />
              {row.email}
            </p>
          </div>
        </div>
      )
    },
    {
      key: 'role',
      header: 'Role',
      width: 'w-40',
      render: (value: string) => (
        <Badge variant="outline">
          {value}
        </Badge>
      )
    },
    {
      key: 'propertyLink',
      header: 'Linked Property',
      width: 'w-48',
      render: (value: string) => value || '-'
    },
    {
      key: 'createdAt',
      header: 'Joined Date',
      width: 'w-32',
      render: (value: string) => new Date(value).toLocaleDateString()
    },
    {
      key: 'actions',
      header: 'Actions',
      width: 'w-32',
      render: (_: any, row: any) => (
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm">
            <Edit className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      )
    }
  ];
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Member Management</h1>
          <p className="text-sm text-gray-600 mt-1">
            Manage member accounts and their property associations
          </p>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add New Member
            </Button>
          </DialogTrigger>
          {/* Corrected DialogContent for scrolling */}
          <DialogContent className="sm:max-w-md max-h-[70vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Member</DialogTitle>
              <DialogDescription>
                Create a new member account with property access
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    aria-invalid={!!getErrorMessage('firstName')}
                    aria-describedby="firstName-error"
                  />
                  {getErrorMessage('firstName') && (
                    <p id="firstName-error" className="text-sm text-red-500 mt-1">
                      {getErrorMessage('firstName')}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    aria-invalid={!!getErrorMessage('lastName')}
                    aria-describedby="lastName-error"
                  />
                  {getErrorMessage('lastName') && (
                    <p id="lastName-error" className="text-sm text-red-500 mt-1">
                      {getErrorMessage('lastName')}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  aria-invalid={!!getErrorMessage('email')}
                  aria-describedby="email-error"
                />
                {getErrorMessage('email') && (
                  <p id="email-error" className="text-sm text-red-500 mt-1">
                    {getErrorMessage('email')}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  aria-invalid={!!getErrorMessage('password')}
                  aria-describedby="password-error"
                />
                {getErrorMessage('password') && (
                  <p id="password-error" className="text-sm text-red-500 mt-1">
                    {getErrorMessage('password')}
                  </p>
                )}
              </div>

              {/* Confirm Password Field */}
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  aria-invalid={!!getErrorMessage('confirmPassword')}
                  aria-describedby="confirmPassword-error"
                />
                {getErrorMessage('confirmPassword') && (
                  <p id="confirmPassword-error" className="text-sm text-red-500 mt-1">
                    {getErrorMessage('confirmPassword')}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <Select
                  value={formData.role}
                  onValueChange={handleRoleChange}
                >
                  <SelectTrigger aria-invalid={!!getErrorMessage('role')} aria-describedby="role-error">
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="superAdmin">Super Admin</SelectItem>
                    <SelectItem value="groupManager">Group Manager</SelectItem>
                    <SelectItem value="brandManager">Brand Manager</SelectItem>
                    <SelectItem value="hotelManager">Hotel Manager</SelectItem>
                    <SelectItem value="staff">Staff</SelectItem>
                  </SelectContent>
                </Select>
                {getErrorMessage('role') && (
                  <p id="role-error" className="text-sm text-red-500 mt-1">
                    {getErrorMessage('role')}
                  </p>
                )}
              </div>

              {(formData.role === 'brandManager' || formData.role === 'groupManager') && (
                <div className="space-y-2">
                  <Label htmlFor="name">{formData.role === 'brandManager' ? 'Brand Name' : 'Group Name'}</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    aria-invalid={!!getErrorMessage('name')}
                    aria-describedby="name-error"
                  />
                  {getErrorMessage('name') && (
                    <p id="name-error" className="text-sm text-red-500 mt-1">
                      {getErrorMessage('name')}
                    </p>
                  )}
                </div>
              )}

              {(formData.userLevel === 0 || formData.userLevel === 1) && (
                <div className="space-y-2">
                  <Label htmlFor="propertyLink">Property Link</Label>
                  <Select
                    value={formData.propertyLink}
                    onValueChange={(value) => setFormData({ ...formData, propertyLink: value })}
                  >
                    <SelectTrigger aria-invalid={!!getErrorMessage('propertyLink')} aria-describedby="propertyLink-error">
                      <SelectValue placeholder="Select property" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Grand Plaza Hotel">Grand Plaza Hotel</SelectItem>
                      <SelectItem value="Oceanview Resort">Oceanview Resort</SelectItem>
                      <SelectItem value="City Center Inn">City Center Inn</SelectItem>
                      <SelectItem value="Mountain View Lodge">Mountain View Lodge</SelectItem>
                    </SelectContent>
                  </Select>
                  {getErrorMessage('propertyLink') && (
                    <p id="propertyLink-error" className="text-sm text-red-500 mt-1">
                      {getErrorMessage('propertyLink')}
                    </p>
                  )}
                </div>
              )}

              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => { setIsDialogOpen(false); setErrors([]); }}>
                  Cancel
                </Button>
                <Button type="submit">
                  Create Member
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="text-2xl font-bold text-gray-900">{mockMembers.length}</div>
          <p className="text-sm text-gray-600">Total Members</p>
        </Card>
        <Card className="p-4">
          <div className="text-2xl font-bold text-gray-900">
            {mockMembers.filter(m => m.role === 'Premium Member').length}
          </div>
          <p className="text-sm text-gray-600">Premium Members</p>
        </Card>
        <Card className="p-4">
          <div className="text-2xl font-bold text-gray-900">
            {mockMembers.filter(m => m.role === 'Gold Member').length}
          </div>
          <p className="text-sm text-gray-600">Gold Members</p>
        </Card>
        <Card className="p-4">
          <div className="text-2xl font-bold text-gray-900">
            {mockMembers.filter(m => m.propertyLink).length}
          </div>
          <p className="text-sm text-gray-600">Linked to Properties</p>
        </Card>
      </div>

      {/* Members Table */}
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900">All Members</h2>
          <p className="text-sm text-gray-600">
            View and manage all member accounts
          </p>
        </div>

        <DataTable
          data={mockMembers}
          columns={columns}
          searchKey="firstName"
          searchPlaceholder="Search members..."
          itemsPerPage={10}
        />
      </div>
    </div>
  );
}