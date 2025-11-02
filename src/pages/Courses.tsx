import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import Layout from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { BookOpen } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Course {
  id: string;
  name: string;
  description: string;
  isEnrolled?: boolean;
}

const Courses = () => {
  const { user, isAdmin } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    fetchCourses();
  }, [user]);

  const fetchCourses = async () => {
    try {
      const { data: coursesData, error: coursesError } = await supabase
        .from("courses")
        .select("*");

      if (coursesError) throw coursesError;

      // Check enrollment status for each course
      if (user) {
        const { data: enrollmentsData, error: enrollmentsError } = await supabase
          .from("enrollments")
          .select("course_id")
          .eq("user_id", user.id);

        if (enrollmentsError) throw enrollmentsError;

        const enrolledCourseIds = enrollmentsData.map((e) => e.course_id);
        const coursesWithEnrollment = coursesData.map((course) => ({
          ...course,
          isEnrolled: enrolledCourseIds.includes(course.id),
        }));

        setCourses(coursesWithEnrollment);
      } else {
        setCourses(coursesData);
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Courses</h1>
          <p className="text-muted-foreground">Browse and enroll in CMA courses</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <Card
              key={course.id}
              className="shadow-soft hover:shadow-medium transition-all cursor-pointer"
              onClick={() => navigate(`/courses/${course.id}`)}
            >
              <CardHeader>
                <div className="flex items-center space-x-2 mb-2">
                  <BookOpen className="h-6 w-6 text-primary" />
                  <CardTitle className="text-xl">{course.name}</CardTitle>
                </div>
                <CardDescription>{course.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  variant={course.isEnrolled ? "secondary" : "default"}
                  className="w-full"
                  disabled={course.isEnrolled}
                >
                  {course.isEnrolled ? "Enrolled" : "View Course"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Courses;
