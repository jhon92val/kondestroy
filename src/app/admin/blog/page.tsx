
'use client';

import { useState, useEffect } from 'react';
import type { Post } from '@/lib/db/types';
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
import { PlusCircle, Pencil, Trash2, Loader2 } from 'lucide-react';
import { BlogForm } from '@/components/admin/blog-form';
import { useI18n } from '@/components/i18n-provider';

export default function BlogAdminPage() {
  const { toast } = useToast();
  const { t } = useI18n();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [postToDelete, setPostToDelete] = useState<Post | null>(null);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/blog');
      if (!res.ok) throw new Error('Failed to fetch posts');
      const data = await res.json();
      setPosts(data);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: t('Admin.errorTitle'),
        description: t('Admin.Blog.fetchError'),
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleAddNew = () => {
    setEditingPost(null);
    setIsFormOpen(true);
  };

  const handleEdit = (post: Post) => {
    setEditingPost(post);
    setIsFormOpen(true);
  };
  
  const handleDeleteTrigger = (post: Post) => {
    setPostToDelete(post);
  };

  const handleDeleteConfirm = async () => {
    if (!postToDelete) return;

    try {
      const res = await fetch(`/api/blog/${postToDelete.id}`, {
        method: 'DELETE',
      });

      if (!res.ok) throw new Error('Failed to delete post');
      
      toast({
        title: t('Admin.Blog.deleteSuccessTitle'),
        description: t('Admin.Blog.deleteSuccessDescription', { title: postToDelete.title }),
      });
      await fetchPosts();
    } catch (error) {
      toast({
        variant: 'destructive',
        title: t('Admin.errorTitle'),
        description: t('Admin.Blog.deleteError'),
      });
    } finally {
        setPostToDelete(null);
    }
  };

  const handleFormSubmit = async (data: any) => {
    const isEditing = !!editingPost;
    const url = isEditing ? `/api/blog/${editingPost!.id}` : '/api/blog';
    const method = isEditing ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({ error: `Request failed with status ${res.status}` }));
        const errorMessage = Array.isArray(errorData.error) ? errorData.error.map((e: any) => e.message).join(', ') : errorData.error;
        throw new Error(errorMessage || `Failed to ${isEditing ? 'update' : 'create'} post`);
      }

      toast({
        title: isEditing ? t('Admin.Blog.updateSuccessTitle') : t('Admin.Blog.createSuccessTitle'),
        description: t('Admin.Blog.saveSuccessDescription', { title: data.title }),
      });
      
      setIsFormOpen(false);
      setEditingPost(null);
      await fetchPosts();
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: t('Admin.errorTitle'),
        description: error.message || t('Admin.Blog.saveError'),
      });
    }
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight uppercase">{t('Admin.Blog.title')}</h1>
          <p className="text-muted-foreground">{t('Admin.Blog.description')}</p>
        </div>
        <Button onClick={handleAddNew}>
          <PlusCircle className="mr-2 h-4 w-4" />
          {t('Admin.Blog.addNewButton')}
        </Button>
      </div>

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t('Admin.Blog.tableTitle')}</TableHead>
              <TableHead>{t('Admin.Blog.tableCategory')}</TableHead>
              <TableHead>{t('Admin.Blog.tableAuthor')}</TableHead>
              <TableHead>{t('Admin.Blog.tableDate')}</TableHead>
              <TableHead className="text-right">{t('Admin.tableActions')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={5} className="h-48 text-center">
                  <Loader2 className="mx-auto h-8 w-8 animate-spin text-muted-foreground" />
                </TableCell>
              </TableRow>
            ) : posts.map((post) => (
              <TableRow key={post.id}>
                <TableCell className="font-medium">{post.title}</TableCell>
                <TableCell><Badge variant="secondary">{post.category}</Badge></TableCell>
                <TableCell>{post.author}</TableCell>
                <TableCell>{post.date}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" onClick={() => handleEdit(post)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => handleDeleteTrigger(post)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      
      <AlertDialog open={!!postToDelete} onOpenChange={(open) => !open && setPostToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('Admin.deleteDialogTitle')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('Admin.deleteDialogDescription')} {t('Admin.Blog.deleteDialogItem', { title: postToDelete?.title })}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setPostToDelete(null)}>{t('Admin.cancelButton')}</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm}>{t('Admin.continueButton')}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Dialog open={isFormOpen} onOpenChange={(open) => {
        if (!open) {
          setEditingPost(null);
        }
        setIsFormOpen(open);
      }}>
        <DialogContent className="w-screen h-screen max-w-none top-0 left-0 rounded-none translate-x-0 translate-y-0 flex flex-col p-0">
          <DialogHeader className="p-6 pb-4 flex-shrink-0">
            <DialogTitle>{editingPost ? t('Admin.Blog.editFormTitle') : t('Admin.Blog.createFormTitle')}</DialogTitle>
            <DialogDescription>
              {editingPost ? t('Admin.Blog.editFormDescription') : t('Admin.Blog.createFormDescription')}
            </DialogDescription>
          </DialogHeader>
          <div className="overflow-y-auto flex-grow px-6">
            <BlogForm 
              initialData={editingPost} 
              onSubmit={handleFormSubmit}
              onCancel={() => setIsFormOpen(false)}
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
