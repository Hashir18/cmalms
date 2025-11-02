import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, Globe, TrendingUp, BookOpen, Users, CheckCircle } from "lucide-react";

const Recognition = () => {
  return (
    <Layout>
      <div className="space-y-8">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="bg-gradient-primary p-4 rounded-full">
              <Award className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-foreground">CMA Global Recognition</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            The Certified Management Accountant (CMA) credential is recognized worldwide as the gold standard for management accounting professionals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="shadow-medium hover:shadow-glow transition-all">
            <CardHeader>
              <Globe className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Global Recognition</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-muted-foreground">
              <p>Recognized in over 140 countries worldwide</p>
              <p>Accepted by multinational corporations and Fortune 500 companies</p>
              <p>Valued across diverse industries including healthcare, technology, manufacturing, and finance</p>
            </CardContent>
          </Card>

          <Card className="shadow-medium hover:shadow-glow transition-all">
            <CardHeader>
              <TrendingUp className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Career Advancement</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-muted-foreground">
              <p>CMAs earn 58% more than non-certified peers globally</p>
              <p>Opens doors to senior management positions like CFO, Controller, and Finance Director</p>
              <p>Enhances credibility and professional reputation</p>
            </CardContent>
          </Card>

          <Card className="shadow-medium hover:shadow-glow transition-all">
            <CardHeader>
              <Users className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Professional Network</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-muted-foreground">
              <p>Join a global community of over 100,000 CMAs</p>
              <p>Access exclusive networking events and conferences</p>
              <p>Connect with industry leaders and experts</p>
            </CardContent>
          </Card>
        </div>

        <Card className="shadow-medium bg-gradient-card">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center space-x-2">
              <CheckCircle className="h-6 w-6 text-primary" />
              <span>Recognition by Professional Bodies</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-foreground">United States & Americas</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>American Institute of CPAs (AICPA) - Mutual recognition agreement</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Financial Executives International (FEI)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Institute of Management Accountants (IMA) - Issuing body</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-foreground">Europe & Middle East</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Chartered Institute of Management Accountants (CIMA) - UK</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Association of Chartered Certified Accountants (ACCA)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Institute of Chartered Accountants in England and Wales (ICAEW)</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-foreground">Asia Pacific</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>CPA Australia - Mutual recognition for management accounting</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Institute of Chartered Accountants of India (ICAI)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Hong Kong Institute of CPAs (HKICPA)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Singapore Accountancy Commission (SAC)</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-foreground">International Bodies</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>International Federation of Accountants (IFAC)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Global Management Accounting Principles (GMAP)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Chartered Global Management Accountant (CGMA) designation partnership</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-medium">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center space-x-2">
              <BookOpen className="h-6 w-6 text-primary" />
              <span>Industry Demand & Opportunities</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-3">High-Demand Sectors</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start space-x-2">
                    <div className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                    <span>Corporate Finance & Treasury Management</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                    <span>Financial Planning & Analysis (FP&A)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                    <span>Internal Audit & Risk Management</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                    <span>Management Consulting</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                    <span>Performance Management & Analytics</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-3">Career Paths</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start space-x-2">
                    <div className="h-2 w-2 rounded-full bg-secondary mt-2 flex-shrink-0"></div>
                    <span>Chief Financial Officer (CFO)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="h-2 w-2 rounded-full bg-secondary mt-2 flex-shrink-0"></div>
                    <span>Finance Director / Controller</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="h-2 w-2 rounded-full bg-secondary mt-2 flex-shrink-0"></div>
                    <span>Strategic Business Partner</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="h-2 w-2 rounded-full bg-secondary mt-2 flex-shrink-0"></div>
                    <span>Financial Analyst / Manager</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="h-2 w-2 rounded-full bg-secondary mt-2 flex-shrink-0"></div>
                    <span>Cost Accounting Manager</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-medium bg-primary text-primary-foreground">
          <CardContent className="py-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Why Choose CMA?</h2>
            <p className="text-lg opacity-90 max-w-3xl mx-auto">
              The CMA certification demonstrates your expertise in financial planning, analysis, control, and decision support.
              It's a strategic credential that positions you as a valuable business partner who can drive organizational success
              through financial insights and strategic thinking.
            </p>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default Recognition;
