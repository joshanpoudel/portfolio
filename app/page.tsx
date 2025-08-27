"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Mail,
  Github,
  Linkedin,
  MapPin,
  Calendar,
  Award,
  Code,
  Database,
  Brain,
  Smartphone,
  Phone,
  FileText,
  GraduationCap,
  Trophy,
  User,
  Globe,
  BookOpen,
  Download,
  MessageCircle,
  BadgeIcon as Certificate,
  Camera,
} from "lucide-react"
import Image from "next/image"

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home")
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [formSubmitted, setFormSubmitted] = useState(false)

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name && formData.email && formData.message) {
      setFormSubmitted(true)
      setFormData({ name: "", email: "", message: "" })
    }
  }

  const sections = [
    { id: "home", label: "Home", icon: "🏠" },
    { id: "about", label: "About", icon: "👤" },
    { id: "skills", label: "Skills", icon: "💡" },
    { id: "projects", label: "Projects", icon: "📂" },
    { id: "cv", label: "CV", icon: "📄" }, // Added CV section
    { id: "education", label: "Education", icon: "🎓" },
    { id: "achievements", label: "Achievements", icon: "🏆" },
    { id: "contact", label: "Contact", icon: "📬" },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="font-bold text-xl text-primary animate-pulse">Joshan Poudel</div>
            <div className="hidden md:flex space-x-8">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                    activeSection === section.id
                      ? "text-primary bg-primary/10 shadow-lg"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  }`}
                >
                  {section.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-background border-t border-border">
        <div className="grid grid-cols-4 gap-1 p-2">
          {sections.slice(0, 4).map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`p-3 rounded-lg text-xs font-medium transition-all duration-300 transform hover:scale-105 ${
                activeSection === section.id ? "text-primary bg-primary/10" : "text-muted-foreground"
              }`}
            >
              <div className="text-lg mb-1">{section.icon}</div>
              {section.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main className="pt-16 pb-20 md:pb-8">
        {/* Home Section */}
        {activeSection === "home" && (
          <section className="min-h-screen flex items-center justify-center px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="mb-8 animate-fade-in">
                <div className="relative mb-6 group">
                  <Image
                    src="/images/joshan-profile.webp"
                    alt="Joshan Poudel"
                    width={200}
                    height={200}
                    className="rounded-full mx-auto border-4 border-primary/20 transition-all duration-500 group-hover:border-primary/40 group-hover:scale-105 shadow-xl hover:shadow-2xl animate-bounce-slow"
                  />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 animate-slide-up">
                  Hi, I'm{" "}
                  <span className="text-primary bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent animate-pulse">
                    Joshan Poudel
                  </span>
                </h1>
                <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-slide-up">
                  Computer Engineer & Aspiring Data Scientist and AI/ML Specialist
                </p>
                <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto animate-slide-up-delay-1">
                  Passionate about building mobile apps, data-driven solutions, and AI/ML tools. Currently expanding
                  expertise into Data Science and Artificial Intelligence with hands-on experience in Flutter and
                  Python.
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-4 mb-8 animate-slide-up-delay-3">
                <Button
                  onClick={() => setActiveSection("projects")}
                  size="lg"
                  className="gap-2 transform hover:scale-105 transition-all duration-300 hover:shadow-lg"
                >
                  <Code className="w-4 h-4" />
                  View My Work
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setActiveSection("contact")}
                  size="lg"
                  className="gap-2 transform hover:scale-105 transition-all duration-300 hover:shadow-lg"
                >
                  <Mail className="w-4 h-4" />
                  Get In Touch
                </Button>
              </div>

              <div className="flex justify-center space-x-6 animate-slide-up-delay-4">
                <a
                  href="https://www.linkedin.com/in/joshan-poudel"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-all duration-300 transform hover:scale-125 hover:rotate-12"
                >
                  <Linkedin className="w-6 h-6" />
                </a>
                <a
                  href="https://github.com/joshanpoudel"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-all duration-300 transform hover:scale-125 hover:rotate-12"
                >
                  <Github className="w-6 h-6" />
                </a>
                <a
                  href="mailto:josanpoudel444@gmail.com"
                  className="text-muted-foreground hover:text-primary transition-all duration-300 transform hover:scale-125 hover:rotate-12"
                >
                  <Mail className="w-6 h-6" />
                </a>
              </div>
            </div>
          </section>
        )}

        {/* About Section */}
        {activeSection === "about" && (
          <section className="py-20 px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 animate-fade-in">About Me</h2>
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="animate-slide-left">
                  <div className="relative group">
                    <Image
                      src="/images/joshan-profile.webp"
                      alt="Joshan Poudel"
                      width={400}
                      height={400}
                      className="rounded-lg mx-auto transition-all duration-500 group-hover:scale-105 shadow-lg hover:shadow-2xl"
                    />
                    <div className="absolute inset-0 rounded-lg bg-gradient-to-tr from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </div>
                <div className="animate-slide-right">
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                    Computer Engineer with hands-on experience in <strong>Flutter</strong> and <strong>Python</strong>,
                    currently expanding expertise into <strong>Data Science</strong> and <strong>AI/ML</strong>.
                  </p>
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                    Skilled in building mobile applications, developing machine learning models, and creating
                    data-driven solutions for real-world problems.
                  </p>
                  <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                    Passionate about leveraging AI and machine learning technologies to solve complex challenges and
                    create innovative solutions.
                  </p>

                  <div className="space-y-4">
                    <div className="flex items-center gap-3 transform hover:translate-x-2 transition-transform duration-300">
                      <MapPin className="w-5 h-5 text-primary" />
                      <span>Morang, Nepal</span>
                    </div>
                    <div className="flex items-center gap-3 transform hover:translate-x-2 transition-transform duration-300">
                      <Calendar className="w-5 h-5 text-primary" />
                      <span>Available for opportunities</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Skills Section */}
        {activeSection === "skills" && (
          <section className="py-20 px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 animate-fade-in">My Skills</h2>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="transform hover:scale-105 transition-all duration-300 hover:shadow-lg animate-slide-up">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Code className="w-5 h-5 text-primary" />
                      Programming
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <Badge variant="secondary" className="hover:bg-primary/20 transition-colors duration-300">
                        Flutter (Skillful)
                      </Badge>
                      <Badge variant="secondary" className="hover:bg-primary/20 transition-colors duration-300">
                        Python (Skillful)
                      </Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card className="transform hover:scale-105 transition-all duration-300 hover:shadow-lg animate-slide-up-delay-1">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Database className="w-5 h-5 text-primary" />
                      Data Science
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <Badge variant="secondary" className="hover:bg-primary/20 transition-colors duration-300">
                        NumPy
                      </Badge>
                      <Badge variant="secondary" className="hover:bg-primary/20 transition-colors duration-300">
                        Pandas
                      </Badge>
                      <Badge variant="secondary" className="hover:bg-primary/20 transition-colors duration-300">
                        Matplotlib
                      </Badge>
                      <Badge variant="secondary" className="hover:bg-primary/20 transition-colors duration-300">
                        Scikit-Learn
                      </Badge>
                      <Badge variant="secondary" className="hover:bg-primary/20 transition-colors duration-300">
                        Jupyter Notebooks
                      </Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card className="transform hover:scale-105 transition-all duration-300 hover:shadow-lg animate-slide-up-delay-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Brain className="w-5 h-5 text-primary" />
                      Languages
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <Badge variant="secondary" className="hover:bg-primary/20 transition-colors duration-300">
                        Nepali (Expert)
                      </Badge>
                      <Badge variant="secondary" className="hover:bg-primary/20 transition-colors duration-300">
                        English (Expert)
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>
        )}

        {/* Projects Section */}
        {activeSection === "projects" && (
          <section className="py-20 px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 animate-fade-in">Projects</h2>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Web Scraping Projects */}
                <Card className="hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 animate-slide-up group">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 group-hover:text-primary transition-colors duration-300">
                      <Code className="w-5 h-5 text-primary group-hover:rotate-12 transition-transform duration-300" />
                      IMDB Web Scraping
                    </CardTitle>
                    <CardDescription>Movie Data Extraction</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      Automated web scraping system to extract movie information, ratings, and metadata from IMDB. Built
                      robust data extraction pipeline with error handling and rate limiting.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Python
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        BeautifulSoup
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Requests
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Pandas
                      </Badge>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2 bg-transparent hover:bg-primary/10 transition-all duration-300 transform hover:scale-105"
                      asChild
                    >
                      <a href="https://github.com/joshanpoudel" target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4" />
                        View Code
                      </a>
                    </Button>
                  </CardContent>
                </Card>

                {/* Sipalaya Info Tech Scraper */}
                <Card className="hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 animate-slide-up-delay-1 group">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 group-hover:text-primary transition-colors duration-300">
                      <Database className="w-5 h-5 text-primary group-hover:rotate-12 transition-transform duration-300" />
                      Sipalaya Info Tech Scraper
                    </CardTitle>
                    <CardDescription>Business Data Collection</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      Developed web scraping solution for Sipalaya Info Tech to collect and analyze business data.
                      Implemented data cleaning and structured storage for further analysis.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Python
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Selenium
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        CSV Processing
                      </Badge>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2 bg-transparent hover:bg-primary/10 transition-all duration-300 transform hover:scale-105"
                      asChild
                    >
                      <a href="https://github.com/joshanpoudel" target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4" />
                        View Code
                      </a>
                    </Button>
                  </CardContent>
                </Card>

                {/* Customer Churn Prediction */}
                <Card className="hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 animate-slide-up-delay-2 group">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 group-hover:text-primary transition-colors duration-300">
                      <Brain className="w-5 h-5 text-primary group-hover:rotate-12 transition-transform duration-300" />
                      Customer Churn Prediction
                    </CardTitle>
                    <CardDescription>ML Classification Model</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      Built machine learning model to predict customer churn using historical data. Achieved high
                      accuracy through feature engineering and model optimization.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Python
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Scikit-Learn
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Pandas
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Matplotlib
                      </Badge>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2 bg-transparent hover:bg-primary/10 transition-all duration-300 transform hover:scale-105"
                      asChild
                    >
                      <a href="https://github.com/joshanpoudel" target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4" />
                        View Code
                      </a>
                    </Button>
                  </CardContent>
                </Card>

                {/* Fake News Detection */}
                <Card className="hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 animate-slide-up-delay-3 group">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 group-hover:text-primary transition-colors duration-300">
                      <Brain className="w-5 h-5 text-primary group-hover:rotate-12 transition-transform duration-300" />
                      Fake News Detection
                    </CardTitle>
                    <CardDescription>NLP Classification System</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      Developed NLP-based system to detect fake news articles using text analysis and machine learning.
                      Implemented feature extraction and classification algorithms.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Python
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        NLTK
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        TF-IDF
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Classification
                      </Badge>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2 bg-transparent hover:bg-primary/10 transition-all duration-300 transform hover:scale-105"
                      asChild
                    >
                      <a href="https://github.com/joshanpoudel" target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4" />
                        View Code
                      </a>
                    </Button>
                  </CardContent>
                </Card>

                {/* Loan Approval Prediction */}
                <Card className="hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 animate-slide-up-delay-4 group">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 group-hover:text-primary transition-colors duration-300">
                      <Database className="w-5 h-5 text-primary group-hover:rotate-12 transition-transform duration-300" />
                      Loan Approval Prediction
                    </CardTitle>
                    <CardDescription>Financial ML Model</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      Created predictive model for loan approval decisions based on applicant data. Implemented
                      comprehensive data preprocessing and model evaluation.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Python
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Random Forest
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Feature Engineering
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Cross-validation
                      </Badge>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2 bg-transparent hover:bg-primary/10 transition-all duration-300 transform hover:scale-105"
                      asChild
                    >
                      <a href="https://github.com/joshanpoudel" target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4" />
                        View Code
                      </a>
                    </Button>
                  </CardContent>
                </Card>

                {/* Titanic Survival Prediction */}
                <Card className="hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 animate-slide-up-delay-5 group">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 group-hover:text-primary transition-colors duration-300">
                      <Brain className="w-5 h-5 text-primary group-hover:rotate-12 transition-transform duration-300" />
                      Titanic Survival Prediction
                    </CardTitle>
                    <CardDescription>Classic ML Problem</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      Implemented Titanic survival prediction using both traditional methods and modern ML pipelines.
                      Compared approaches with and without Pipeline and ColumnTransformer.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Python
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Pipeline
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        ColumnTransformer
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Model Comparison
                      </Badge>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2 bg-transparent hover:bg-primary/10 transition-all duration-300 transform hover:scale-105"
                      asChild
                    >
                      <a href="https://github.com/joshanpoudel" target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4" />
                        View Code
                      </a>
                    </Button>
                  </CardContent>
                </Card>

                {/* CampusConnect App */}
                <Card className="hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 animate-slide-up-delay-6 md:col-span-2 lg:col-span-1 group">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 group-hover:text-primary transition-colors duration-300">
                      <Smartphone className="w-5 h-5 text-primary group-hover:rotate-12 transition-transform duration-300" />
                      CampusConnect App
                    </CardTitle>
                    <CardDescription>Student Information System</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      Comprehensive student information system for managing course materials, announcements, and student
                      data. Features real-time updates and secure data management.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Flutter
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Firebase
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Real-time DB
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Authentication
                      </Badge>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2 bg-transparent hover:bg-primary/10 transition-all duration-300 transform hover:scale-105"
                      asChild
                    >
                      <a
                        href="https://github.com/joshanpoudel/campus-connect-app"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="w-4 h-4" />
                        View Code
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <div className="mt-16">
                <h3 className="text-2xl font-bold text-center mb-8 animate-fade-in">Project Categories</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <Card className="text-center transform hover:scale-105 transition-all duration-300 hover:shadow-lg animate-slide-up">
                    <CardHeader>
                      <CardTitle className="flex items-center justify-center gap-2">
                        <Code className="w-6 h-6 text-primary" />
                        Web Scraping
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">
                        Automated data extraction from websites using Python, BeautifulSoup, and Selenium
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="text-center transform hover:scale-105 transition-all duration-300 hover:shadow-lg animate-slide-up-delay-1">
                    <CardHeader>
                      <CardTitle className="flex items-center justify-center gap-2">
                        <Brain className="w-6 h-6 text-primary" />
                        Machine Learning
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">
                        Predictive models for classification and regression problems using scikit-learn
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="text-center transform hover:scale-105 transition-all duration-300 hover:shadow-lg animate-slide-up-delay-2">
                    <CardHeader>
                      <CardTitle className="flex items-center justify-center gap-2">
                        <Smartphone className="w-6 h-6 text-primary" />
                        Mobile Development
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">
                        Cross-platform mobile applications using Flutter with Firebase integration
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* CV Section */}
        {activeSection === "cv" && (
          <section className="py-20 px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 animate-fade-in">Curriculum Vitae</h2>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Professional Photo */}
                <Card className="hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 animate-slide-up group">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 group-hover:text-primary transition-colors duration-300">
                      <Camera className="w-5 h-5 text-primary group-hover:rotate-12 transition-transform duration-300" />
                      Joshan Poudel
                    </CardTitle>
                    <CardDescription>Computer Engineer & Aspiring Data Scientist</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-center mb-4">
                      <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-primary/20 group-hover:border-primary/40 transition-all duration-300">
                        <Image
                          src="/images/joshan-profile.webp"
                          alt="Joshan Poudel - Professional Photo"
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="flex flex-wrap gap-2 justify-center">
                        <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                          AI/ML Enthusiast
                        </Badge>
                        <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                          Problem Solver
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Contact Information */}
                <Card className="hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 animate-slide-up-delay-1 group">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 group-hover:text-primary transition-colors duration-300">
                      <User className="w-5 h-5 text-primary group-hover:rotate-12 transition-transform duration-300" />
                      Contact Information
                    </CardTitle>
                    <CardDescription>Get in touch</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 text-muted-foreground mb-4">
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-primary" />
                        <span>9816063719</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-primary" />
                        <span>josanpoudel444@gmail.com</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span>Imadole, Lalitpur</span>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2 bg-transparent hover:bg-primary/10 transition-all duration-300 transform hover:scale-105"
                      asChild
                    >
                      <a href="mailto:josanpoudel444@gmail.com">
                        <Mail className="w-4 h-4" />
                        Send Email
                      </a>
                    </Button>
                  </CardContent>
                </Card>

                {/* Professional Summary */}
                <Card className="hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 animate-slide-up-delay-1 group">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 group-hover:text-primary transition-colors duration-300">
                      <FileText className="w-5 h-5 text-primary group-hover:rotate-12 transition-transform duration-300" />
                      Professional Summary
                    </CardTitle>
                    <CardDescription>About Me</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      Enthusiastic and dedicated developer with hands-on experience in Flutter and Python, currently
                      expanding expertise into Data Science. Skilled in building mobile applications, scripting
                      automation tools, and exploring data-driven solutions.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Problem Solver
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Tech Enthusiast
                      </Badge>
                    </div>
                  </CardContent>
                </Card>

                {/* Programming Skills */}
                <Card className="hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 animate-slide-up-delay-2 group">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 group-hover:text-primary transition-colors duration-300">
                      <Code className="w-5 h-5 text-primary group-hover:rotate-12 transition-transform duration-300" />
                      Programming Skills
                    </CardTitle>
                    <CardDescription>Technical Expertise</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      Proficient in modern programming languages and frameworks with focus on mobile development and
                      data science.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Flutter - Skillful
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Python - Skillful
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Jupyter - Expert
                      </Badge>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2 bg-transparent hover:bg-primary/10 transition-all duration-300 transform hover:scale-105"
                      asChild
                    >
                      <a href="https://github.com/joshanpoudel" target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4" />
                        View Projects
                      </a>
                    </Button>
                  </CardContent>
                </Card>

                {/* Data Science Skills */}
                <Card className="hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 animate-slide-up-delay-3 group">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 group-hover:text-primary transition-colors duration-300">
                      <Database className="w-5 h-5 text-primary group-hover:rotate-12 transition-transform duration-300" />
                      Data Science Skills
                    </CardTitle>
                    <CardDescription>Analytics & ML</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      Experienced in data analysis, visualization, and machine learning with Python ecosystem tools.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        NumPy - Experienced
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Pandas - Experienced
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Matplotlib - Experienced
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Scikit Learn - Beginner
                      </Badge>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2 bg-transparent hover:bg-primary/10 transition-all duration-300 transform hover:scale-105"
                      asChild
                    >
                      <a href="#projects" onClick={() => setActiveSection("projects")}>
                        <Brain className="w-4 h-4" />
                        View ML Projects
                      </a>
                    </Button>
                  </CardContent>
                </Card>

                {/* Languages */}
                <Card className="hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 animate-slide-up-delay-4 group">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 group-hover:text-primary transition-colors duration-300">
                      <Globe className="w-5 h-5 text-primary group-hover:rotate-12 transition-transform duration-300" />
                      Languages
                    </CardTitle>
                    <CardDescription>Communication Skills</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      Fluent in multiple languages enabling effective communication in diverse environments.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Nepali - Expert
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        English - Expert
                      </Badge>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2 bg-transparent hover:bg-primary/10 transition-all duration-300 transform hover:scale-105"
                      asChild
                    >
                      <a href="#contact" onClick={() => setActiveSection("contact")}>
                        <MessageCircle className="w-4 h-4" />
                        Get in Touch
                      </a>
                    </Button>
                  </CardContent>
                </Card>

                {/* Education */}
                <Card className="hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 animate-slide-up-delay-5 group">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 group-hover:text-primary transition-colors duration-300">
                      <GraduationCap className="w-5 h-5 text-primary group-hover:rotate-12 transition-transform duration-300" />
                      Education
                    </CardTitle>
                    <CardDescription>Academic Background</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      BE Computer Engineering from Madan Bhandari College of Engineering, with strong foundation in
                      computer science and engineering principles.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        BE Computer
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        2019-2025
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        +2 Science
                      </Badge>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2 bg-transparent hover:bg-primary/10 transition-all duration-300 transform hover:scale-105"
                      asChild
                    >
                      <a href="#education" onClick={() => setActiveSection("education")}>
                        <BookOpen className="w-4 h-4" />
                        View Details
                      </a>
                    </Button>
                  </CardContent>
                </Card>

                {/* Achievements */}
                <Card className="hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 animate-slide-up-delay-6 group">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 group-hover:text-primary transition-colors duration-300">
                      <Award className="w-5 h-5 text-primary group-hover:rotate-12 transition-transform duration-300" />
                      Achievements
                    </CardTitle>
                    <CardDescription>Recognition & Awards</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      Recognized for technical excellence and innovation in competitive programming and hackathon
                      events.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        1st Runner Up
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Vertex Hacks
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Hackathon
                      </Badge>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2 bg-transparent hover:bg-primary/10 transition-all duration-300 transform hover:scale-105"
                      disabled
                    >
                      <Trophy className="w-4 h-4" />
                      Achievement
                    </Button>
                  </CardContent>
                </Card>

                {/* Training & Certifications */}
                <Card className="hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 animate-slide-up-delay-7 group">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 group-hover:text-primary transition-colors duration-300">
                      <BookOpen className="w-5 h-5 text-primary group-hover:rotate-12 transition-transform duration-300" />
                      Certifications
                    </CardTitle>
                    <CardDescription>Continuous Learning</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      Completed comprehensive courses in Data Science and Python programming from reputable online
                      platforms.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Data Science - Udemy
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Python - FreeCodeCamp
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        2025
                      </Badge>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2 bg-transparent hover:bg-primary/10 transition-all duration-300 transform hover:scale-105"
                      disabled
                    >
                      <Certificate className="w-4 h-4" />
                      Certified
                    </Button>
                  </CardContent>
                </Card>

                {/* Featured Project - CampusConnect */}
                <Card className="hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 animate-slide-up-delay-8 group">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 group-hover:text-primary transition-colors duration-300">
                      <Smartphone className="w-5 h-5 text-primary group-hover:rotate-12 transition-transform duration-300" />
                      CampusConnect App
                    </CardTitle>
                    <CardDescription>Student Information System</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      Developed a comprehensive student information system to manage course materials, announcements,
                      and student data with Firebase integration.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Flutter
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Firebase
                      </Badge>
                      <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                        Real-time DB
                      </Badge>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2 bg-transparent hover:bg-primary/10 transition-all duration-300 transform hover:scale-105"
                      asChild
                    >
                      <a
                        href="https://github.com/joshanpoudel/campus-connect-app"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="w-4 h-4" />
                        View Code
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Download CV Button */}
              <div className="text-center mt-16">
                <Button
                  size="lg"
                  className="gap-2 bg-primary hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 animate-bounce-gentle"
                  onClick={() => window.print()}
                >
                  <Download className="w-5 h-5" />
                  Download CV
                </Button>
              </div>
            </div>
          </section>
        )}

        {/* Education Section */}
        {activeSection === "education" && (
          <section className="py-20 px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 animate-fade-in">Education</h2>

              <div className="space-y-8">
                <Card className="animate-slide-up">
                  <CardHeader>
                    <CardTitle>BE in Computer Engineering</CardTitle>
                    <CardDescription>Madan Bhandari College of Engineering, Morang</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Aug 2019 - Jan 2025</p>
                  </CardContent>
                </Card>

                <Card className="animate-slide-up-delay-1">
                  <CardHeader>
                    <CardTitle>+2 Science</CardTitle>
                    <CardDescription>Siddhartha Higher Secondary English School, Damak</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Jan 2017 - Aug 2019</p>
                  </CardContent>
                </Card>

                <Card className="animate-slide-up-delay-2">
                  <CardHeader>
                    <CardTitle>Training & Certifications</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3 transform hover:translate-x-2 transition-transform duration-300">
                        <Award className="w-4 h-4 text-primary" />
                        <span>Introduction to Data Science - Udemy (2025)</span>
                      </div>
                      <div className="flex items-center gap-3 transform hover:translate-x-2 transition-transform duration-300">
                        <Award className="w-4 h-4 text-primary" />
                        <span>Introduction for Everybody - FreeCodeCamp (2025)</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>
        )}

        {/* Achievements Section */}
        {activeSection === "achievements" && (
          <section className="py-20 px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 animate-fade-in">Achievements</h2>

              <Card className="text-center animate-slide-up">
                <CardHeader>
                  <CardTitle className="flex items-center justify-center gap-2 text-2xl">
                    <Award className="w-6 h-6 text-primary" />
                    1st Runner Up
                  </CardTitle>
                  <CardDescription className="text-lg">Vertex Hacks Hackathon</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Recognized for innovative problem-solving and technical excellence in a competitive hackathon
                    environment.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>
        )}

        {/* Contact Section */}
        {activeSection === "contact" && (
          <section className="py-20 px-4">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 animate-fade-in">Get In Touch</h2>

              <Card>
                <CardHeader>
                  <CardTitle>Contact Me</CardTitle>
                  <CardDescription>I'd love to connect! Fill out the form below:</CardDescription>
                </CardHeader>
                <CardContent>
                  {formSubmitted ? (
                    <div className="text-center py-8">
                      <div className="text-green-600 text-lg font-medium mb-2">✅ Thank you!</div>
                      <p className="text-muted-foreground">Your message has been received.</p>
                      <Button onClick={() => setFormSubmitted(false)} variant="outline" className="mt-4">
                        Send Another Message
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="space-y-4">
                      <div>
                        <Input
                          placeholder="Your Name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                        />
                      </div>
                      <div>
                        <Input
                          type="email"
                          placeholder="Your Email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                        />
                      </div>
                      <div>
                        <Textarea
                          placeholder="Your Message"
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          rows={4}
                          required
                        />
                      </div>
                      <Button type="submit" className="w-full">
                        Send Message
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>

              <div className="mt-8 text-center animate-slide-up-delay-3">
                <p className="text-muted-foreground mb-4">Or reach out directly:</p>
                <div className="flex justify-center space-x-6">
                  <a
                    href="mailto:josanpoudel444@gmail.com"
                    className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-all duration-300 transform hover:scale-125 hover:rotate-12"
                  >
                    <Mail className="w-5 h-5" />
                    Email
                  </a>
                  <a
                    href="https://www.linkedin.com/in/joshan-poudel"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-all duration-300 transform hover:scale-125 hover:rotate-12"
                  >
                    <Linkedin className="w-5 h-5" />
                    LinkedIn
                  </a>
                  <a
                    href="https://github.com/joshanpoudel"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-all duration-300 transform hover:scale-125 hover:rotate-12"
                  >
                    <Github className="w-5 h-5" />
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-muted-foreground">Built with ❤️ using Next.js & Tailwind CSS • © 2025 Joshan Poudel</p>
        </div>
      </footer>
    </div>
  )
}
