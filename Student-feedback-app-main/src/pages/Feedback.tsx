import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';
import { Layout } from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Star, MessageSquare, Edit, Trash2, Plus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function Feedback() {
  const { user } = useAuth();
  const { courses, feedbacks, submitFeedback, updateFeedback, deleteFeedback } = useData();
  const { toast } = useToast();

  const [selectedCourse, setSelectedCourse] = useState('');
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Edit state
  const [editingFeedback, setEditingFeedback] = useState<any>(null);
  const [editRating, setEditRating] = useState(0);
  const [editMessage, setEditMessage] = useState('');

  const userFeedbacks = feedbacks.filter(f => f.studentId === user?.id);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCourse || rating === 0) {
      toast({
        title: "Please fill all fields",
        description: "Course and rating are required.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);
    const success = await submitFeedback(selectedCourse, rating, message);
    
    if (success) {
      toast({
        title: "Feedback submitted!",
        description: "Thank you for your feedback.",
      });
      setSelectedCourse('');
      setRating(0);
      setMessage('');
    } else {
      toast({
        title: "Error",
        description: "Failed to submit feedback. Please try again.",
        variant: "destructive"
      });
    }
    setIsSubmitting(false);
  };

  const handleEdit = (feedback: any) => {
    setEditingFeedback(feedback);
    setEditRating(feedback.rating);
    setEditMessage(feedback.message);
  };

  const handleUpdate = async () => {
    if (!editingFeedback || editRating === 0) return;

    const success = await updateFeedback(editingFeedback.id, editRating, editMessage);
    
    if (success) {
      toast({
        title: "Feedback updated!",
        description: "Your feedback has been successfully updated.",
      });
      setEditingFeedback(null);
    } else {
      toast({
        title: "Error",
        description: "Failed to update feedback.",
        variant: "destructive"
      });
    }
  };

  const handleDelete = async (feedbackId: string) => {
    const success = await deleteFeedback(feedbackId);
    
    if (success) {
      toast({
        title: "Feedback deleted",
        description: "Your feedback has been removed.",
      });
    } else {
      toast({
        title: "Error",
        description: "Failed to delete feedback.",
        variant: "destructive"
      });
    }
  };

  const StarRating = ({ value, onChange, readonly = false }: { value: number; onChange?: (rating: number) => void; readonly?: boolean }) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            className={`p-1 ${readonly ? 'cursor-default' : 'hover:scale-110 transition-transform'}`}
            onClick={() => !readonly && onChange && onChange(star)}
            disabled={readonly}
          >
            <Star
              className={`h-5 w-5 ${
                star <= value 
                  ? 'fill-yellow-400 text-yellow-400' 
                  : 'text-muted-foreground'
              }`}
            />
          </button>
        ))}
      </div>
    );
  };

  return (
    <Layout>
      <div className="container mx-auto py-8 space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Course Feedback</h1>
          <p className="text-muted-foreground">
            Share your thoughts and help improve course quality.
          </p>
        </div>

        {/* Submit New Feedback */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5" />
              Submit New Feedback
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="course">Course</Label>
                  <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a course" />
                    </SelectTrigger>
                    <SelectContent>
                      {courses.map((course) => (
                        <SelectItem key={course.id} value={course.id}>
                          {course.code} - {course.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Rating</Label>
                  <StarRating value={rating} onChange={setRating} />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Feedback Message</Label>
                <Textarea
                  id="message"
                  placeholder="Share your detailed feedback about the course..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                />
              </div>

              <Button type="submit" disabled={isSubmitting} className="w-full md:w-auto">
                {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* My Feedback */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              My Feedback ({userFeedbacks.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {userFeedbacks.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                No feedback submitted yet. Submit your first feedback above!
              </p>
            ) : (
              <div className="space-y-4">
                {userFeedbacks.map((feedback) => (
                  <div key={feedback.id} className="border rounded-lg p-4 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold">{feedback.courseName}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <StarRating value={feedback.rating} readonly />
                          <Badge variant="outline">{feedback.rating}/5</Badge>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => handleEdit(feedback)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Edit Feedback</DialogTitle>
                              <DialogDescription>
                                Update your feedback for {feedback.courseName}
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div>
                                <Label>Rating</Label>
                                <StarRating value={editRating} onChange={setEditRating} />
                              </div>
                              <div>
                                <Label>Message</Label>
                                <Textarea
                                  value={editMessage}
                                  onChange={(e) => setEditMessage(e.target.value)}
                                  rows={4}
                                />
                              </div>
                            </div>
                            <DialogFooter>
                              <Button onClick={handleUpdate}>Update Feedback</Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>

                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Feedback</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to delete this feedback? This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction 
                                onClick={() => handleDelete(feedback.id)}
                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                              >
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </div>

                    {feedback.message && (
                      <p className="text-sm text-muted-foreground">{feedback.message}</p>
                    )}

                    <div className="text-xs text-muted-foreground">
                      Submitted: {new Date(feedback.createdAt).toLocaleDateString()}
                      {feedback.updatedAt && (
                        <span> • Updated: {new Date(feedback.updatedAt).toLocaleDateString()}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}