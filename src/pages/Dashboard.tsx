import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import Layout from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useNavigate } from "react-router-dom";
import { BookOpen, FileText, User, Mail, Phone, ExternalLink } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Course {
  id: string;
  name: string;
  description: string;
}

interface Paper {
  id: string;
  title: string;
  description: string;
  file_url: string;
  content: string;
  course_id: string;
  course: {
    name: string;
  };
}

interface Profile {
  name: string;
  email: string;
  phone: string;
}

const Dashboard = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [enrolledCourses, setEnrolledCourses] = useState<Course[]>([]);
  const [papers, setPapers] = useState<Paper[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [coursePapers, setCoursePapers] = useState<Paper[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const fetchData = async () => {
    try {
      // Fetch profile
      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("name, email, phone")
        .eq("id", user?.id)
        .single();

      if (profileError) throw profileError;
      setProfile(profileData);

      // Fetch enrolled courses
      const { data: enrollmentsData, error: enrollmentsError } = await supabase
        .from("enrollments")
        .select(`
          course_id,
          courses (
            id,
            name,
            description
          )
        `)
        .eq("user_id", user?.id);

      if (enrollmentsError) throw enrollmentsError;
      
      const courses = enrollmentsData
        .map((e: any) => e.courses)
        .filter(Boolean) as Course[];
      
      setEnrolledCourses(courses);

      // Fetch papers for enrolled courses
      const courseIds = courses.map((c) => c.id);
      if (courseIds.length > 0) {
        const { data: papersData, error: papersError } = await supabase
          .from("papers")
          .select(`
            id,
            title,
            description,
            file_url,
            content,
            course_id,
            courses (
              name
            )
          `)
          .in("course_id", courseIds);

        if (papersError) throw papersError;
        setPapers(papersData as any);
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const handleViewPapers = (course: Course) => {
    setSelectedCourse(course);
    const filtered = papers.filter((p) => p.course_id === course.id);
    setCoursePapers(filtered);
    setIsDialogOpen(true);
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back to your learning hub</p>
        </div>

        {/* Profile Card */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="h-5 w-5 text-primary" />
              <span>Profile Information</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-center space-x-2 text-muted-foreground">
              <User className="h-4 w-4" />
              <span>{profile?.name}</span>
            </div>
            <div className="flex items-center space-x-2 text-muted-foreground">
              <Mail className="h-4 w-4" />
              <span>{profile?.email}</span>
            </div>
            {profile?.phone && (
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>{profile.phone}</span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Enrolled Courses */}
        <div>
          <h2 className="text-2xl font-semibold mb-4 flex items-center space-x-2">
            <BookOpen className="h-6 w-6 text-primary" />
            <span>My Courses</span>
          </h2>
          {enrolledCourses.length === 0 ? (
            <Card className="shadow-soft">
              <CardContent className="py-8 text-center">
                <p className="text-muted-foreground">
                  You are not enrolled in any courses yet.
                </p>
                <Button
                  onClick={() => navigate("/courses")}
                  className="mt-4"
                >
                  Browse Courses
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {enrolledCourses.map((course) => (
                <Card key={course.id} className="shadow-soft hover:shadow-medium transition-all">
                  <CardHeader>
                    <CardTitle className="text-lg">{course.name}</CardTitle>
                    <CardDescription>{course.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => navigate(`/courses/${course.id}`)}
                    >
                      View Course
                    </Button>
                    <Button
                      className="w-full flex items-center space-x-2"
                      onClick={() => handleViewPapers(course)}
                    >
                      <FileText className="h-4 w-4" />
                      <span>View Papers</span>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Papers */}
        {papers.length > 0 && (
          <div>
            <h2 className="text-2xl font-semibold mb-4 flex items-center space-x-2">
              <FileText className="h-6 w-6 text-primary" />
              <span>Available Papers</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {papers.map((paper) => (
                <Card key={paper.id} className="shadow-soft">
                  <CardHeader>
                    <CardTitle className="text-lg">{paper.title}</CardTitle>
                    <CardDescription>{paper.course.name}</CardDescription>
                  </CardHeader>
                  {paper.description && (
                    <CardContent>
                      <p className="text-muted-foreground text-sm">{paper.description}</p>
                    </CardContent>
                  )}
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <FileText className="h-6 w-6 text-primary" />
              <span>Papers for {selectedCourse?.name}</span>
            </DialogTitle>
            <DialogDescription>
              View and access all papers related to this course
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {coursePapers.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                No papers available for this course yet.
              </p>
            ) : (
              coursePapers.map((paper) => (
                <Card key={paper.id} className="shadow-soft">
                  <CardHeader>
                    <CardTitle className="text-lg">{paper.title}</CardTitle>
                    {paper.description && (
                      <CardDescription>{paper.description}</CardDescription>
                    )}
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {paper.content && (
                      <div className="bg-muted p-4 rounded-md">
                        <p className="text-sm whitespace-pre-wrap">{paper.content}</p>
                      </div>
                    )}
                    {paper.file_url && (
                      <Button
                        variant="outline"
                        className="w-full flex items-center space-x-2"
                        onClick={() => window.open(paper.file_url, "_blank")}
                      >
                        <ExternalLink className="h-4 w-4" />
                        <span>Open File</span>
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </DialogContent>
      </Dialog>
    </Layout>
  );
};

export default Dashboard;
