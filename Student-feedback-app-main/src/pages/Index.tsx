import { useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { GraduationCap } from 'lucide-react';

const Index = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 to-muted/20">
      <div className="text-center space-y-6 max-w-2xl mx-auto px-4">
        <div className="flex justify-center mb-8">
          <div className="p-4 bg-primary rounded-full">
            <GraduationCap className="h-12 w-12 text-primary-foreground" />
          </div>
        </div>
        <h1 className="text-5xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
          EduFeedback
        </h1>
        <p className="text-xl text-muted-foreground max-w-lg mx-auto">
          Share your course experiences and help improve education quality for everyone.
        </p>
        <div className="flex gap-4 justify-center pt-4">
          <Button onClick={() => navigate('/login')} size="lg">
            Sign In
          </Button>
          <Button onClick={() => navigate('/signup')} variant="outline" size="lg">
            Get Started
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Index;
