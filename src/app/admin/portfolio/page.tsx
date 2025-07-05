
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { PlusCircle, Pencil, Trash2, Loader2, Image as ImageIcon } from 'lucide-react';
import type { PortfolioItem } from '@/lib/db/types';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import { PortfolioForm } from '@/components/admin/portfolio-form';

export default function PortfolioAdminPage() {
  const { toast } = useToast();
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<PortfolioItem | null>(null);
  const [itemToDelete, setItemToDelete] = useState<PortfolioItem | null>(null);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/portfolio');
      if (!res.ok) throw new Error('Failed to fetch portfolio items');
      const data = await res.json();
      setItems(data);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not fetch portfolio items.',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleAddNew = () => {
    setEditingItem(null);
    setIsFormOpen(true);
  };

  const handleEdit = (item: PortfolioItem) => {
    setEditingItem(item);
    setIsFormOpen(true);
  };
  
  const handleDeleteTrigger = (item: PortfolioItem) => {
    setItemToDelete(item);
  };

  const handleDeleteConfirm = async () => {
    if (!itemToDelete) return;

    try {
      const res = await fetch(`/api/portfolio/${itemToDelete.id}`, {
        method: 'DELETE',
      });

      if (!res.ok) throw new Error('Failed to delete item');
      
      toast({
        title: 'Item Deleted',
        description: `"${itemToDelete.title}" has been removed.`,
      });
      await fetchItems();
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not delete item.',
      });
    } finally {
        setItemToDelete(null);
    }
  };

  const handleFormSubmit = async (data: any) => {
    const isEditing = !!editingItem;
    const url = isEditing ? `/api/portfolio/${editingItem!.id}` : '/api/portfolio';
    const method = isEditing ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({ error: `Request failed with status ${res.status}` }));
        throw new Error(errorData.error || `Failed to ${isEditing ? 'update' : 'create'} item`);
      }

      toast({
        title: `Item ${isEditing ? 'Updated' : 'Added'}`,
        description: `"${data.title}" has been successfully ${isEditing ? 'updated' : 'added'}.`,
      });
      
      setIsFormOpen(false);
      setEditingItem(null);
      await fetchItems();
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error.message || `Could not ${isEditing ? 'update' : 'create'} item.`,
      });
    }
  };


  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight uppercase">Manage Portfolio</h1>
          <p className="text-muted-foreground">Add, edit, or delete your portfolio items.</p>
        </div>
        <Button onClick={handleAddNew}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add New Item
        </Button>
      </div>

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">Image</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={5} className="h-48 text-center">
                  <Loader2 className="mx-auto h-8 w-8 animate-spin text-muted-foreground" />
                </TableCell>
              </TableRow>
            ) : items.map((item) => {
               let coverImage = 'https://placehold.co/50x50.png';
               try {
                 const images = JSON.parse(item.imageUrls);
                 if (Array.isArray(images) && images.length > 0) {
                   coverImage = images[0].imageUrl;
                 }
               } catch (e) {
                 console.error("Failed to parse imageUrls", e);
               }

              return (
              <TableRow key={item.id}>
                <TableCell>
                  {coverImage.startsWith('http') ? (
                    <Image
                      src={coverImage}
                      alt={item.title}
                      width={50}
                      height={50}
                      className="rounded-md object-cover"
                    />
                  ) : (
                    <div className="w-[50px] h-[50px] bg-secondary flex items-center justify-center rounded-md">
                        <ImageIcon className="h-6 w-6 text-muted-foreground"/>
                    </div>
                  )}
                </TableCell>
                <TableCell className="font-medium">{item.title}</TableCell>
                <TableCell><Badge variant="secondary">{item.category}</Badge></TableCell>
                <TableCell>{item.date}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" onClick={() => handleEdit(item)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => handleDeleteTrigger(item)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            )})}
          </TableBody>
        </Table>
      </div>
      
      <AlertDialog open={!!itemToDelete} onOpenChange={(open) => !open && setItemToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the item
              "{itemToDelete?.title}".
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setItemToDelete(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm}>Continue</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Dialog open={isFormOpen} onOpenChange={(open) => {
        if (!open) {
          setEditingItem(null);
        }
        setIsFormOpen(open);
      }}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>{editingItem ? 'EDIT ITEM' : 'ADD NEW ITEM'}</DialogTitle>
            <DialogDescription>
              {editingItem ? "Make changes to your portfolio item here." : "Add a new item to your portfolio."} Click save when you're done.
            </DialogDescription>
          </DialogHeader>
          <PortfolioForm 
            initialData={editingItem} 
            onSubmit={handleFormSubmit}
            onCancel={() => setIsFormOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
