import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

export interface Course {
  id: string;
  name: string;
  code: string;
  description: string;
}

export interface Feedback {
  id: string;
  studentId: string;
  studentName: string;
  courseId: string;
  courseName: string;
  rating: number;
  message: string;
  createdAt: string;
  updatedAt?: string;
}

interface DataContextType {
  courses: Course[];
  feedbacks: Feedback[];
  students: any[];
  submitFeedback: (courseId: string, rating: number, message: string) => Promise<boolean>;
  updateFeedback: (feedbackId: string, rating: number, message: string) => Promise<boolean>;
  deleteFeedback: (feedbackId: string) => Promise<boolean>;
  addCourse: (name: string, code: string, description: string) => Promise<boolean>;
  updateCourse: (courseId: string, name: string, code: string, description: string) => Promise<boolean>;
  deleteCourse: (courseId: string) => Promise<boolean>;
  toggleStudentBlock: (studentId: string) => Promise<boolean>;
  deleteStudent: (studentId: string) => Promise<boolean>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// Demo data
const initialCourses: Course[] = [
  { id: '1', name: 'Introduction to Computer Science', code: 'CS101', description: 'Fundamentals of programming and computer science concepts' },
  { id: '2', name: 'Data Structures and Algorithms', code: 'CS201', description: 'Advanced data structures and algorithm analysis' },
  { id: '3', name: 'Database Systems', code: 'CS301', description: 'Design and implementation of database systems' },
  { id: '4', name: 'Web Development', code: 'CS401', description: 'Full-stack web application development' },
  { id: '5', name: 'Machine Learning', code: 'CS501', description: 'Introduction to machine learning algorithms and applications' },
];

const initialFeedbacks: Feedback[] = [
  {
    id: '1',
    studentId: '1',
    studentName: 'John Student',
    courseId: '1',
    courseName: 'Introduction to Computer Science',
    rating: 5,
    message: 'Excellent course! The professor explained concepts very clearly.',
    createdAt: '2024-01-15T10:00:00Z'
  },
  {
    id: '2',
    studentId: '1',
    studentName: 'John Student',
    courseId: '2',
    courseName: 'Data Structures and Algorithms',
    rating: 4,
    message: 'Challenging but rewarding. Could use more practical examples.',
    createdAt: '2024-01-20T14:30:00Z'
  }
];

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [feedbacks, setFeedbacks] = useState<Feedback[]>(initialFeedbacks);
  const [students, setStudents] = useState([
    { id: '1', name: 'John Student', email: 'student@demo.com', isBlocked: false, joinedAt: '2024-01-01' },
    { id: '3', name: 'Jane Doe', email: 'jane@demo.com', isBlocked: false, joinedAt: '2024-01-05' },
    { id: '4', name: 'Mike Wilson', email: 'mike@demo.com', isBlocked: true, joinedAt: '2024-01-10' },
  ]);
  
  const { user } = useAuth();

  const submitFeedback = async (courseId: string, rating: number, message: string): Promise<boolean> => {
    if (!user) return false;
    
    const course = courses.find(c => c.id === courseId);
    if (!course) return false;

    const newFeedback: Feedback = {
      id: Date.now().toString(),
      studentId: user.id,
      studentName: user.name,
      courseId,
      courseName: course.name,
      rating,
      message,
      createdAt: new Date().toISOString()
    };

    setFeedbacks(prev => [newFeedback, ...prev]);
    return true;
  };

  const updateFeedback = async (feedbackId: string, rating: number, message: string): Promise<boolean> => {
    setFeedbacks(prev => prev.map(f => 
      f.id === feedbackId 
        ? { ...f, rating, message, updatedAt: new Date().toISOString() }
        : f
    ));
    return true;
  };

  const deleteFeedback = async (feedbackId: string): Promise<boolean> => {
    setFeedbacks(prev => prev.filter(f => f.id !== feedbackId));
    return true;
  };

  const addCourse = async (name: string, code: string, description: string): Promise<boolean> => {
    const newCourse: Course = {
      id: Date.now().toString(),
      name,
      code,
      description
    };
    setCourses(prev => [...prev, newCourse]);
    return true;
  };

  const updateCourse = async (courseId: string, name: string, code: string, description: string): Promise<boolean> => {
    setCourses(prev => prev.map(c => 
      c.id === courseId ? { ...c, name, code, description } : c
    ));
    return true;
  };

  const deleteCourse = async (courseId: string): Promise<boolean> => {
    setCourses(prev => prev.filter(c => c.id !== courseId));
    // Remove associated feedbacks
    setFeedbacks(prev => prev.filter(f => f.courseId !== courseId));
    return true;
  };

  const toggleStudentBlock = async (studentId: string): Promise<boolean> => {
    setStudents(prev => prev.map(s => 
      s.id === studentId ? { ...s, isBlocked: !s.isBlocked } : s
    ));
    return true;
  };

  const deleteStudent = async (studentId: string): Promise<boolean> => {
    setStudents(prev => prev.filter(s => s.id !== studentId));
    // Remove associated feedbacks
    setFeedbacks(prev => prev.filter(f => f.studentId !== studentId));
    return true;
  };

  return (
    <DataContext.Provider value={{
      courses,
      feedbacks,
      students,
      submitFeedback,
      updateFeedback,
      deleteFeedback,
      addCourse,
      updateCourse,
      deleteCourse,
      toggleStudentBlock,
      deleteStudent
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}