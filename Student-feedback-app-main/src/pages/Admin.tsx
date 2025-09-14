import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';
import { Layout } from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Users, BookOpen, MessageSquare, Plus, Edit, Trash2, Ban, UserCheck, Star, Download, Filter } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function Admin() {
  const { user } = useAuth();
  const { 
    courses, 
    feedbacks, 
    students, 
    addCourse, 
    updateCourse, 
    deleteCourse,
    toggleStudentBlock,
    deleteStudent 
  } = useData();
  const { toast } = useToast();

  // Course form state
  const [courseForm, setCourseForm] = useState({
    name: '',
    code: '',
    description: ''
  });

  // Edit course state
  const [editingCourse, setEditingCourse] = useState<any>(null);
  const [editCourseForm, setEditCourseForm] = useState({
    name: '',
    code: '',
    description: ''
  });

  // Feedback filters
  const [feedbackFilters, setFeedbackFilters] = useState({
    course: '',
    rating: '',
    student: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Filtered feedbacks
  const filteredFeedbacks = feedbacks.filter(feedback => {
    if (feedbackFilters.course && feedback.courseId !== feedbackFilters.course) return false;
    if (feedbackFilters.rating && feedback.rating.toString() !== feedbackFilters.rating) return false;
    if (feedbackFilters.student && feedback.studentId !== feedbackFilters.student) return false;
    return true;
  });

  const handleAddCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const success = await addCourse(courseForm.name, courseForm.code, courseForm.description);
    
    if (success) {
      toast({
        title: "Course added!",
        description: `${courseForm.code} has been successfully created.`,
      });
      setCourseForm({ name: '', code: '', description: '' });
    } else {
      toast({
        title: "Error",
        description: "Failed to add course. Please try again.",
        variant: "destructive"
      });
    }
    setIsSubmitting(false);
  };

  const handleEditCourse = (course: any) => {
    setEditingCourse(course);
    setEditCourseForm({
      name: course.name,
      code: course.code,
      description: course.description
    });
  };

  const handleUpdateCourse = async () => {
    if (!editingCourse) return;

    const success = await updateCourse(
      editingCourse.id,
      editCourseForm.name,
      editCourseForm.code,
      editCourseForm.description
    );

    if (success) {
      toast({
        title: "Course updated!",
        description: "Course information has been successfully updated.",
      });
      setEditingCourse(null);
    } else {
      toast({
        title: "Error",
        description: "Failed to update course.",
        variant: "destructive"
      });
    }
  };

  const handleDeleteCourse = async (courseId: string, courseName: string) => {
    const success = await deleteCourse(courseId);
    
    if (success) {
      toast({
        title: "Course deleted",
        description: `${courseName} has been removed.`,
      });
    } else {
      toast({
        title: "Error",
        description: "Failed to delete course.",
        variant: "destructive"
      });
    }
  };

  const handleToggleStudentBlock = async (studentId: string, studentName: string, isBlocked: boolean) => {
    const success = await toggleStudentBlock(studentId);
    
    if (success) {
      toast({
        title: isBlocked ? "Student unblocked" : "Student blocked",
        description: `${studentName} has been ${isBlocked ? 'unblocked' : 'blocked'}.`,
      });
    } else {
      toast({
        title: "Error",
        description: "Failed to update student status.",
        variant: "destructive"
      });
    }
  };

  const handleDeleteStudent = async (studentId: string, studentName: string) => {
    const success = await deleteStudent(studentId);
    
    if (success) {
      toast({
        title: "Student deleted",
        description: `${studentName} has been removed from the system.`,
      });
    } else {
      toast({
        title: "Error",
        description: "Failed to delete student.",
        variant: "destructive"
      });
    }
  };

  const exportFeedbackCSV = () => {
    const headers = ['Student Name', 'Course Name', 'Rating', 'Message', 'Date'];
    const csvContent = [
      headers.join(','),
      ...filteredFeedbacks.map(f => [
        f.studentName,
        f.courseName,
        f.rating,
        `"${f.message.replace(/"/g, '""')}"`,
        new Date(f.createdAt).toLocaleDateString()
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'feedback-export.csv';
    a.click();
    window.URL.revokeObjectURL(url);

    toast({
      title: "Export successful",
      description: "Feedback data has been exported to CSV.",
    });
  };

  if (user?.role !== 'admin') {
    return (
      <Layout>
        <div className="container mx-auto py-8">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-2">Access Denied</h2>
                <p className="text-muted-foreground">
                  You don't have permission to access this page.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto py-8">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground">
              Manage students, courses, and feedback.
            </p>
          </div>

          <Tabs defaultValue="students" className="space-y-6">
            <TabsList>
              <TabsTrigger value="students">Student Management</TabsTrigger>
              <TabsTrigger value="courses">Course Management</TabsTrigger>
              <TabsTrigger value="feedback">Feedback Management</TabsTrigger>
            </TabsList>

            <TabsContent value="students" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Student Management ({students.length})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Joined</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {students.map((student) => (
                        <TableRow key={student.id}>
                          <TableCell className="font-medium">{student.name}</TableCell>
                          <TableCell>{student.email}</TableCell>
                          <TableCell>
                            <Badge variant={student.isBlocked ? "destructive" : "default"}>
                              {student.isBlocked ? 'Blocked' : 'Active'}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {new Date(student.joinedAt).toLocaleDateString()}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleToggleStudentBlock(student.id, student.name, student.isBlocked)}
                              >
                                {student.isBlocked ? (
                                  <>
                                    <UserCheck className="h-4 w-4 mr-1" />
                                    Unblock
                                  </>
                                ) : (
                                  <>
                                    <Ban className="h-4 w-4 mr-1" />
                                    Block
                                  </>
                                )}
                              </Button>

                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button variant="outline" size="sm">
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>Delete Student</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      Are you sure you want to delete {student.name}? This will remove all their feedback as well.
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction 
                                      onClick={() => handleDeleteStudent(student.id, student.name)}
                                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                    >
                                      Delete
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="courses" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="h-5 w-5" />
                    Add New Course
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleAddCourse} className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="courseName">Course Name</Label>
                        <Input
                          id="courseName"
                          placeholder="Introduction to Computer Science"
                          value={courseForm.name}
                          onChange={(e) => setCourseForm(prev => ({ ...prev, name: e.target.value }))}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="courseCode">Course Code</Label>
                        <Input
                          id="courseCode"
                          placeholder="CS101"
                          value={courseForm.code}
                          onChange={(e) => setCourseForm(prev => ({ ...prev, code: e.target.value }))}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="courseDescription">Description</Label>
                      <Textarea
                        id="courseDescription"
                        placeholder="Course description..."
                        value={courseForm.description}
                        onChange={(e) => setCourseForm(prev => ({ ...prev, description: e.target.value }))}
                        rows={3}
                      />
                    </div>

                    <Button type="submit" disabled={isSubmitting}>
                      {isSubmitting ? 'Adding...' : 'Add Course'}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5" />
                    Course List ({courses.length})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Code</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {courses.map((course) => (
                        <TableRow key={course.id}>
                          <TableCell className="font-mono">{course.code}</TableCell>
                          <TableCell className="font-medium">{course.name}</TableCell>
                          <TableCell className="max-w-xs truncate">{course.description}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button 
                                    variant="outline" 
                                    size="sm"
                                    onClick={() => handleEditCourse(course)}
                                  >
                                    <Edit className="h-4 w-4" />
                                  </Button>
                                </DialogTrigger>
                                <DialogContent>
                                  <DialogHeader>
                                    <DialogTitle>Edit Course</DialogTitle>
                                    <DialogDescription>
                                      Update course information
                                    </DialogDescription>
                                  </DialogHeader>
                                  <div className="space-y-4">
                                    <div className="grid gap-4 md:grid-cols-2">
                                      <div>
                                        <Label>Course Name</Label>
                                        <Input
                                          value={editCourseForm.name}
                                          onChange={(e) => setEditCourseForm(prev => ({ ...prev, name: e.target.value }))}
                                        />
                                      </div>
                                      <div>
                                        <Label>Course Code</Label>
                                        <Input
                                          value={editCourseForm.code}
                                          onChange={(e) => setEditCourseForm(prev => ({ ...prev, code: e.target.value }))}
                                        />
                                      </div>
                                    </div>
                                    <div>
                                      <Label>Description</Label>
                                      <Textarea
                                        value={editCourseForm.description}
                                        onChange={(e) => setEditCourseForm(prev => ({ ...prev, description: e.target.value }))}
                                        rows={3}
                                      />
                                    </div>
                                  </div>
                                  <DialogFooter>
                                    <Button onClick={handleUpdateCourse}>Update Course</Button>
                                  </DialogFooter>
                                </DialogContent>
                              </Dialog>

                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button variant="outline" size="sm">
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>Delete Course</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      Are you sure you want to delete {course.name}? This will remove all associated feedback.
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction 
                                      onClick={() => handleDeleteCourse(course.id, course.name)}
                                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                    >
                                      Delete
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="feedback" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="h-5 w-5" />
                      All Feedback ({filteredFeedbacks.length})
                    </div>
                    <Button onClick={exportFeedbackCSV} variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Export CSV
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Filters */}
                  <div className="grid gap-4 md:grid-cols-4">
                    <div className="space-y-2">
                      <Label>Course</Label>
                      <Select 
                        value={feedbackFilters.course} 
                        onValueChange={(value) => setFeedbackFilters(prev => ({ ...prev, course: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="All courses" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="">All courses</SelectItem>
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
                      <Select 
                        value={feedbackFilters.rating} 
                        onValueChange={(value) => setFeedbackFilters(prev => ({ ...prev, rating: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="All ratings" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="">All ratings</SelectItem>
                          {[5, 4, 3, 2, 1].map((rating) => (
                            <SelectItem key={rating} value={rating.toString()}>
                              {rating} Star{rating !== 1 ? 's' : ''}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Student</Label>
                      <Select 
                        value={feedbackFilters.student} 
                        onValueChange={(value) => setFeedbackFilters(prev => ({ ...prev, student: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="All students" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="">All students</SelectItem>
                          {students.map((student) => (
                            <SelectItem key={student.id} value={student.id}>
                              {student.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>&nbsp;</Label>
                      <Button 
                        variant="outline" 
                        onClick={() => setFeedbackFilters({ course: '', rating: '', student: '' })}
                        className="w-full"
                      >
                        <Filter className="h-4 w-4 mr-2" />
                        Clear Filters
                      </Button>
                    </div>
                  </div>

                  {/* Feedback List */}
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Student</TableHead>
                        <TableHead>Course</TableHead>
                        <TableHead>Rating</TableHead>
                        <TableHead>Message</TableHead>
                        <TableHead>Date</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredFeedbacks.map((feedback) => (
                        <TableRow key={feedback.id}>
                          <TableCell className="font-medium">{feedback.studentName}</TableCell>
                          <TableCell>{feedback.courseName}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              {feedback.rating}
                            </div>
                          </TableCell>
                          <TableCell className="max-w-xs">
                            <p className="truncate" title={feedback.message}>
                              {feedback.message || 'No message'}
                            </p>
                          </TableCell>
                          <TableCell>
                            {new Date(feedback.createdAt).toLocaleDateString()}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>

                  {filteredFeedbacks.length === 0 && (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">No feedback found matching the filters.</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </Layout>
  );
}