'use client';

import { useState } from 'react';
import { mockRoles } from '@/lib/dummy-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus, Shield, Users, Edit, Trash2 } from 'lucide-react';
import { Role } from '@/lib/types';

export default function AccessControlPage() {
  const [roles, setRoles] = useState<Role[]>(mockRoles);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newRoleName, setNewRoleName] = useState('');

  const handlePermissionToggle = (roleId: string, permission: keyof Role['permissions']) => {
    setRoles(roles.map(role => 
      role.id === roleId 
        ? {
            ...role,
            permissions: {
              ...role.permissions,
              [permission]: !role.permissions[permission]
            }
          }
        : role
    ));
  };

  const handleCreateRole = (e: React.FormEvent) => {
    e.preventDefault();
    if (newRoleName.trim()) {
      const newRole: Role = {
        id: Date.now().toString(),
        name: newRoleName,
        permissions: { read: true, write: false, delete: false }
      };
      setRoles([...roles, newRole]);
      setNewRoleName('');
      setIsDialogOpen(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Access Control</h1>
          <p className="text-sm text-gray-600 mt-1">
            Manage user roles and their permissions across the system
          </p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create New Role
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Create New Role</DialogTitle>
              <DialogDescription>
                Add a new role with default permissions. You can modify permissions after creation.
              </DialogDescription>
            </DialogHeader>
            
            <form onSubmit={handleCreateRole} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="roleName">Role Name</Label>
                <Input
                  id="roleName"
                  value={newRoleName}
                  onChange={(e) => setNewRoleName(e.target.value)}
                  placeholder="Enter role name"
                  required
                />
              </div>
              
              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">
                  Create Role
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Roles</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{roles.length}</div>
            <p className="text-xs text-muted-foreground">
              System-wide role definitions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Admin Roles</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {roles.filter(role => role.permissions.delete).length}
            </div>
            <p className="text-xs text-muted-foreground">
              Roles with full access
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Read-Only Roles</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {roles.filter(role => role.permissions.read && !role.permissions.write).length}
            </div>
            <p className="text-xs text-muted-foreground">
              View-only access roles
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Roles and Permissions */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold text-gray-900">Roles & Permissions</h2>
          <p className="text-sm text-gray-600 mt-1">
            Configure permissions for each role in your organization
          </p>
        </div>

        <div className="p-6">
          <div className="space-y-6">
            {roles.map((role) => (
              <Card key={role.id} className="border-2 border-gray-100">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Shield className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{role.name}</h3>
                        <div className="flex space-x-2 mt-1">
                          {role.permissions.read && <Badge variant="outline">Read</Badge>}
                          {role.permissions.write && <Badge variant="outline">Write</Badge>}
                          {role.permissions.delete && <Badge variant="destructive">Delete</Badge>}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">Read Access</p>
                        <p className="text-sm text-gray-600">View data and reports</p>
                      </div>
                      <Switch
                        checked={role.permissions.read}
                        onCheckedChange={() => handlePermissionToggle(role.id, 'read')}
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">Write Access</p>
                        <p className="text-sm text-gray-600">Create and modify data</p>
                      </div>
                      <Switch
                        checked={role.permissions.write}
                        onCheckedChange={() => handlePermissionToggle(role.id, 'write')}
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">Delete Access</p>
                        <p className="text-sm text-gray-600">Remove data permanently</p>
                      </div>
                      <Switch
                        checked={role.permissions.delete}
                        onCheckedChange={() => handlePermissionToggle(role.id, 'delete')}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}