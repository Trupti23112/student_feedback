import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Layout } from '@/components/Layout';
import { MessageSquare, BookOpen, Star, TrendingUp, Users, BarChart3 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { user } = useAuth();
  const { feedbacks, courses, students } = useData();
  const navigate = useNavigate();

  // Student stats
  const userFeedbacks = feedbacks.filter(f => f.studentId === user?.id);
  const avgRating = userFeedbacks.length > 0 
    ? (userFeedbacks.reduce((sum, f) => sum + f.rating, 0) / userFeedbacks.length).toFixed(1)
    : '0';

  // Admin stats
  const totalFeedbacks = feedbacks.length;
  const totalStudents = students.length;
  const overallAvgRating = feedbacks.length > 0
    ? (feedbacks.reduce((sum, f) => sum + f.rating, 0) / feedbacks.length).toFixed(1)
    : '0';

  const recentFeedbacks = feedbacks
    .filter(f => user?.role === 'admin' ? true : f.studentId === user?.id)
    .slice(0, 5);

  return (
    <Layout>
      <div className="container mx-auto py-8 space-y-8">
        {/* Welcome Section */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-muted-foreground">
            {user?.role === 'admin' 
              ? 'Manage courses and monitor student feedback.'
              : 'Submit feedback and track your course experiences.'
            }
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {user?.role === 'student' ? (
            <>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">My Feedback</CardTitle>
                  <MessageSquare className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{userFeedbacks.length}</div>
                  <p className="text-xs text-muted-foreground">
                    Submitted so far
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
                  <Star className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{avgRating}</div>
                  <p className="text-xs text-muted-foreground">
                    Out of 5 stars
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Available Courses</CardTitle>
                  <BookOpen className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{courses.length}</div>
                  <p className="text-xs text-muted-foreground">
                    Ready for feedback
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">This Month</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {userFeedbacks.filter(f => 
                      new Date(f.createdAt).getMonth() === new Date().getMonth()
                    ).length}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Feedback submitted
                  </p>
                </CardContent>
              </Card>
            </>
          ) : (
            <>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Students</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{totalStudents}</div>
                  <p className="text-xs text-muted-foreground">
                    Registered users
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Feedback</CardTitle>
                  <MessageSquare className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{totalFeedbacks}</div>
                  <p className="text-xs text-muted-foreground">
                    Submissions received
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
                  <Star className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{overallAvgRating}</div>
                  <p className="text-xs text-muted-foreground">
                    Overall satisfaction
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Courses</CardTitle>
                  <BookOpen className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{courses.length}</div>
                  <p className="text-xs text-muted-foreground">
                    Available for feedback
                  </p>
                </CardContent>
              </Card>
            </>
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {user?.role === 'student' ? (
                <>
                  <Button onClick={() => navigate('/feedback')} className="w-full justify-start">
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Submit New Feedback
                  </Button>
                  <Button onClick={() => navigate('/profile')} variant="outline" className="w-full justify-start">
                    <Users className="mr-2 h-4 w-4" />
                    Update Profile
                  </Button>
                </>
              ) : (
                <>
                  <Button onClick={() => navigate('/admin')} className="w-full justify-start">
                    <Users className="mr-2 h-4 w-4" />
                    Manage Students
                  </Button>
                  <Button onClick={() => navigate('/analytics')} variant="outline" className="w-full justify-start">
                    <BarChart3 className="mr-2 h-4 w-4" />
                    View Analytics
                  </Button>
                </>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Feedback</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentFeedbacks.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No feedback yet.</p>
                ) : (
                  recentFeedbacks.map((feedback) => (
                    <div key={feedback.id} className="flex items-start justify-between space-x-4">
                      <div className="space-y-1">
                        <p className="text-sm font-medium leading-none">
                          {feedback.courseName}
                        </p>
                        {user?.role === 'admin' && (
                          <p className="text-sm text-muted-foreground">
                            by {feedback.studentName}
                          </p>
                        )}
                        <p className="text-xs text-muted-foreground">
                          {new Date(feedback.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <Badge variant="secondary">
                        {feedback.rating} ⭐
                      </Badge>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}