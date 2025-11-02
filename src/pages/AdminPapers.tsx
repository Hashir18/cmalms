import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { FileText, Plus } from "lucide-react";

interface Course {
  id: string;
  name: string;
}

interface Paper {
  id: string;
  title: string;
  description: string;
  file_url: string;
  courses: {
    name: string;
  };
}

const AdminPapers = () => {
  const { isAdmin } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [papers, setPapers] = useState<Paper[]>([]);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [newPaper, setNewPaper] = useState({
    title: "",
    description: "",
    file_url: "",
    content: "",
    course_id: "",
  });
  const { toast } = useToast();

  useEffect(() => {
    if (isAdmin) {
      fetchCourses();
      fetchPapers();
    }
  }, [isAdmin]);

  const fetchCourses = async () => {
    try {
      const { data, error } = await supabase
        .from("courses")
        .select("id, name");

      if (error) throw error;
      setCourses(data);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const fetchPapers = async () => {
    try {
      const { data, error } = await supabase
        .from("papers")
        .select(`
          id,
          title,
          description,
          file_url,
          courses (
            name
          )
        `);

      if (error) throw error;
      setPapers(data as any);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const handleCreatePaper = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!newPaper.title || !newPaper.course_id) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    try {
      const { error } = await supabase
        .from("papers")
        .insert({
          title: newPaper.title,
          description: newPaper.description,
          file_url: newPaper.file_url,
          content: newPaper.content,
          course_id: newPaper.course_id,
        });

      if (error) throw error;

      toast({
        title: "Success",
        description: "Paper added successfully",
      });

      setNewPaper({ title: "", description: "", file_url: "", content: "", course_id: "" });
      setIsOpen(false);
      fetchPapers();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  if (!isAdmin) {
    return (
      <Layout>
        <div className="text-center py-8">
          <p className="text-muted-foreground">You do not have permission to access this page.</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Papers Management</h1>
            <p className="text-muted-foreground">Manage course papers and materials</p>
          </div>
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button className="flex items-center space-x-2">
                <Plus className="h-4 w-4" />
                <span>Add Paper</span>
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add New Paper</DialogTitle>
                <DialogDescription>
                  Add learning materials or papers for a specific course.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCreatePaper} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="course">Course *</Label>
                  <Select
                    value={newPaper.course_id}
                    onValueChange={(value) => setNewPaper({ ...newPaper, course_id: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a course" />
                    </SelectTrigger>
                    <SelectContent>
                      {courses.map((course) => (
                        <SelectItem key={course.id} value={course.id}>
                          {course.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="title">Title *</Label>
                  <Input
                    id="title"
                    value={newPaper.title}
                    onChange={(e) => setNewPaper({ ...newPaper, title: e.target.value })}
                    placeholder="Paper title"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={newPaper.description}
                    onChange={(e) => setNewPaper({ ...newPaper, description: e.target.value })}
                    placeholder="Brief description"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="file_url">File URL</Label>
                  <Input
                    id="file_url"
                    value={newPaper.file_url}
                    onChange={(e) => setNewPaper({ ...newPaper, file_url: e.target.value })}
                    placeholder="https://..."
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="content">Content</Label>
                  <Textarea
                    id="content"
                    value={newPaper.content}
                    onChange={(e) => setNewPaper({ ...newPaper, content: e.target.value })}
                    placeholder="Paper content or notes"
                    rows={5}
                  />
                </div>
                <Button type="submit" className="w-full">
                  Add Paper
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5 text-primary" />
              <span>All Papers</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Course</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>File URL</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {papers.map((paper) => (
                  <TableRow key={paper.id}>
                    <TableCell className="font-medium">{paper.title}</TableCell>
                    <TableCell>{paper.courses.name}</TableCell>
                    <TableCell>{paper.description || "-"}</TableCell>
                    <TableCell>
                      {paper.file_url ? (
                        <a
                          href={paper.file_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline"
                        >
                          View
                        </a>
                      ) : (
                        "-"
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default AdminPapers;
