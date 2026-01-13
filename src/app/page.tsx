'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  Mail,
  Phone,
  Award,
  Briefcase,
  GraduationCap,
  Code,
  FileText,
  Target,
  BookOpen,
  Users,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink
} from 'lucide-react'
import { motion } from 'framer-motion'

export default function Portfolio() {
  const [mounted, setMounted] = useState(false)
  const [expandedExperience, setExpandedExperience] = useState<Set<number>>(new Set())
  const [expandedProjects, setExpandedProjects] = useState<Set<number>>(new Set())

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleExperience = (index: number) => {
    setExpandedExperience(prev => {
      const newSet = new Set(prev)
      if (newSet.has(index)) {
        newSet.delete(index)
      } else {
        newSet.add(index)
      }
      return newSet
    })
  }

  const toggleProjects = (index: number) => {
    setExpandedProjects(prev => {
      const newSet = new Set(prev)
      if (newSet.has(index)) {
        newSet.delete(index)
      } else {
        newSet.add(index)
      }
      return newSet
    })
  }

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground font-bold">AP</span>
            </div>
            <span className="font-semibold text-lg">Anuj Phalswal</span>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => window.open('mailto:anujphalswal@gmail.com')}>
              <Mail className="w-4 h-4 mr-2" />
              Contact
            </Button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="flex justify-center mb-6">
            <Avatar className="w-32 h-32 border-4 border-primary">
              <AvatarImage src="/avatar.jpg" alt="Anuj Phalswal" />
              <AvatarFallback className="bg-primary text-primary-foreground text-4xl font-bold">AP</AvatarFallback>
            </Avatar>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
            Anuj Phalswal
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-2">
            Mechanical/Production Engineer
          </p>
          <Badge className="mb-6 bg-primary text-primary-foreground hover:bg-primary/90">
            President's Awardee - Govt of India
          </Badge>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Results-driven engineer with 3 years of experience in underground mining operations and mechanical systems optimization at Hindustan Zinc Ltd (Vedanta Group). Specialized in shaft hoisting, dewatering pumps, conveyor belts, crushers, and reliability engineering.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <a href="mailto:anujphalswal@gmail.com" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <Mail className="w-4 h-4" />
              anujphalswal@gmail.com
            </a>
            <span className="text-muted-foreground">|</span>
            <a href="tel:+918860232251" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <Phone className="w-4 h-4" />
              +91-8860232251
            </a>
          </div>
        </motion.div>
      </section>

      {/* Career Objective */}
      <section className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card className="max-w-4xl mx-auto border-l-4 border-l-primary">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Target className="w-6 h-6 text-primary" />
                <CardTitle className="text-2xl">Career Objective</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                Results-driven Mechanical/Production Engineer with 3 years of experience in underground mining operations and mechanical systems optimization at Hindustan Zinc Ltd (Vedanta Group). Specialized in shaft hoisting, dewatering pumps, conveyor belts, crushers, and reliability engineering. Proven track record in production optimization, equipment redesign, and cost-saving initiatives achieving over ₹27 crores annual savings. Currently pursuing a career in the Australian mining sector with a focus on mechanical and reliability engineering roles.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      {/* Education */}
      <section className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <GraduationCap className="w-8 h-8 text-primary" />
            Education
          </h2>
          <div className="max-w-4xl mx-auto space-y-6">
            {[
              {
                degree: 'Manufacturing Processes & Automation Engineering',
                institution: 'Netaji Subhas Institute of Technology, University of Delhi (NSUT), India',
                year: '2018 - 2022',
                details: 'CGPA: 8.06'
              },
              {
                degree: 'CBSE (Class XII)',
                institution: 'R T Ram Sarvodaya CO-ED SSS, Delhi, India',
                year: '2017 - 2018',
                details: 'Aggregate: 79.20%'
              },
              {
                degree: 'CBSE (Class X)',
                institution: 'Golden Valley Public School, Delhi, India',
                year: '2015 - 2016',
                details: 'CGPA: 8.8'
              }
            ].map((edu, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <CardTitle className="text-xl">{edu.degree}</CardTitle>
                    <Badge variant="secondary">{edu.year}</Badge>
                  </div>
                  <CardDescription className="text-base font-medium text-foreground">
                    {edu.institution}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{edu.details}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      </section>

      <Separator className="my-8" />

      {/* Skills */}
      <section className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <Code className="w-8 h-8 text-primary" />
            Skills
          </h2>
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-wrap gap-2">
                  {[
                    'Heat Treatment of Steel',
                    'Basic Metallurgy',
                    'Primary Steel Making',
                    'Electric Vehicles & Public Charging Station',
                    'Industry Safety Standards',
                    'Automotive Engineering',
                    'Six Sigma',
                    'Lean Methodology',
                    'CAD Modelling Software',
                    'Welding',
                    'Casting',
                    'Modern Manufacturing Processes',
                    'Leadership',
                    'Time Management',
                    'Problem Solving',
                    'Team Work',
                    'Event Management',
                    'Excel',
                    'Power BI',
                    'PowerPoint',
                    'Inventory Management',
                    'Material Handling',
                    'Supply Chain Management',
                    'Vibration Analysis',
                    'MATLAB',
                    'NDT Testing',
                    'Value Engineering',
                    'Debottlenecking',
                    'Hoisting & Winder Operations',
                    'Safety Compliances',
                    'RCA'
                  ].map((skill, index) => (
                    <Badge key={index} variant="outline" className="hover:bg-primary hover:text-primary-foreground transition-colors cursor-default">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </section>

      {/* Core Competencies */}
      <section className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <Award className="w-8 h-8 text-primary" />
            Core Competencies
          </h2>
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              'Planning',
              'Liaising & Coordination',
              'Project Management',
              'Supply Chain Management',
              '5S',
              'Lean Six Sigma Methodology',
              'Value Engineering',
              'NDT Testing',
              'Debottlenecking',
              'Hoisting & Winder Operations',
              'Safety Compliances',
              'RCA',
              'Multidisciplinary Coordination'
            ].map((competency, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <p className="font-medium text-sm">{competency}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      </section>

      <Separator className="my-8" />

      {/* Work Experience */}
      <section className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <Briefcase className="w-8 h-8 text-primary" />
            Work Experience
          </h2>
          <div className="max-w-4xl mx-auto space-y-6">
            <Card className="border-l-4 border-l-primary">
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                  <CardTitle className="text-xl">Assistant Manager</CardTitle>
                  <Badge className="w-fit bg-primary text-primary-foreground">August'22 – Present</Badge>
                </div>
                <CardDescription className="text-base font-semibold text-foreground">
                  Vedanta Resources Ltd | Hindustan Zinc Ltd | SK Shaft
                </CardDescription>
                <p className="text-sm text-muted-foreground">
                  Section In-charge: Material Loading Conveyor belt, Crusher, Dewatering system, Ventilation fan commissioning
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="p-0 h-auto"
                        onClick={() => toggleExperience(0)}
                      >
                        Key Achievements
                        {expandedExperience.has(0) ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </Button>
                    </h4>
                    {expandedExperience.has(0) && (
                      <ul className="space-y-3 ml-4 mt-3">
                        <li className="border-l-2 border-primary/50 pl-4">
                          <p className="font-medium text-foreground">Rope Replacement Methodology Optimization</p>
                          <p className="text-sm text-muted-foreground mt-1">
                            Reduced hoist rope replacement time from 15 to 6 days, adding 2 lakh tonnes annual ore hoisting. Achieved ₹4 crores annual savings.
                          </p>
                        </li>
                        <li className="border-l-2 border-primary/50 pl-4">
                          <p className="font-medium text-foreground">Shaft Partition Work (Safety & Productivity)</p>
                          <p className="text-sm text-muted-foreground mt-1">
                            Installed screen brattice along 1 km shaft for simultaneous skip and cage operations. Increased hoisting by 61,000 tonnes/month, generating ₹1.05 crores/month recurring benefit.
                          </p>
                        </li>
                        <li className="border-l-2 border-primary/50 pl-4">
                          <p className="font-medium text-foreground">Grizzly Redesign & Debottlenecking</p>
                          <p className="text-sm text-muted-foreground mt-1">
                            Redesigned grizzly structures to withstand large boulders, reducing downtime by 45 days annually. Achieved ₹19 crores annual savings.
                          </p>
                        </li>
                        <li className="border-l-2 border-primary/50 pl-4">
                          <p className="font-medium text-foreground">Skip Dump Box Removal Infrastructure</p>
                          <p className="text-sm text-muted-foreground mt-1">
                            Engineered modifications for offline maintenance at the head gear area. Added 1.6 lakh tonnes ore hoisting annually, saving ₹3 crores.
                          </p>
                        </li>
                      </ul>
                    )}
                  </div>

                  <Separator />

                  <div>
                    <h4 className="font-semibold mb-2">Responsibilities</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground list-disc list-inside">
                      <li>Visited mines, working in Mill processing and HEMM workshop, supervising safety conditions</li>
                      <li>Preparation of different work procedures, allocations and coordination for inspection with business partners</li>
                      <li>Preparation of work permits and erection schemes for mechanical activities, attended Permit to Work training</li>
                      <li>Module owner of Conveyor safety and material handling</li>
                      <li>Involved in Preparation of Project Execution Plan with senior team members</li>
                      <li>Troubleshooting mechanical malfunctions and breakdowns, performing repairs</li>
                      <li>Documenting processes and maintaining mechanical service records</li>
                      <li>Monitoring availability of parts and replenishing supplies</li>
                      <li>Training co-workers on safe and efficient use of mechanical machinery</li>
                      <li>Managing daily data on Excel (spare parts availability, maintenance time, idle time, breakdown time)</li>
                      <li>Preparing monthly KPIs dashboard using Power BI</li>
                      <li>Using SAP for material Handling</li>
                      <li>Performing weekly NDT vibration testing on wire ropes via Intros MU-B (Russia Make)</li>
                      <li>Supervised shaft hoisting operations including skip & cage systems, conveyor belts, pumps, and compressors</li>
                      <li>Led risk assessments and safety audits for underground mechanical systems</li>
                      <li>Managed project execution for structural and equipment modifications to improve mine output</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                  <CardTitle className="text-xl">Summer Intern</CardTitle>
                  <Badge variant="secondary">Nov'20 - June'21</Badge>
                </div>
                <CardDescription className="text-base font-semibold text-foreground">
                  NMBA (Ministry of Social Justice & Empowerment), Delhi
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Initiative to create awareness about drug abuse by the Ministry of Social Justice & Empowerment.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground list-disc list-inside">
                  <li>Headed Database of 20+ volunteers admitted under the Initiative</li>
                  <li>Generated more than 1.5 lakh of Social Media Reach for the initiative on various platforms</li>
                  <li>Accomplished more than 50x reach than other volunteers in the initiative</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                  <CardTitle className="text-xl">Engineering Intern</CardTitle>
                  <Badge variant="secondary">-</Badge>
                </div>
                <CardDescription className="text-base font-semibold text-foreground">
                  Internshala
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">Training consisted of:</p>
                <ul className="space-y-2 text-sm text-muted-foreground list-disc list-inside">
                  <li>Introduction to 3D Printing, Principles, and Technology modules</li>
                  <li>Preparing 3D Models, Slicing Models, Printing and Post Printing</li>
                  <li>Industrial Applications of 3D Printing</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                  <CardTitle className="text-xl">Survey cum Inspection Intern</CardTitle>
                  <Badge variant="secondary">Dec'21 - Jan'22</Badge>
                </div>
                <CardDescription className="text-base font-semibold text-foreground">
                  Delhi Jal Board (Delhi), Govt of NCT Delhi
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Administered as an Inspection Intern, reviewed more than 500 MR Data of commercial properties at Rajendra Nagar, Delhi.
                </p>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </section>

      <Separator className="my-8" />

      {/* Projects */}
      <section className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <FileText className="w-8 h-8 text-primary" />
            Projects
          </h2>
          <div className="max-w-4xl mx-auto space-y-6">
            {[
              {
                title: 'Gear Train Design Assembly',
                description: 'Developed a gear train design assembly using Autodesk Inventor software. Played a major role in designing and assembly of the final product.',
                details: [
                  'Designed various parts of gearing shafts',
                  'Spur gears, bearing housing, Bearings',
                  'Assembly of simple gear train'
                ]
              },
              {
                title: 'Solar Storm - NSUT Solar Car Concept',
                description: 'Working on development of Solar Cell based car in the NSUT Solar Car concept. Played an important part in vehicle dynamics.',
                details: [
                  'Reviewed various quality checks and inspected the design work',
                  'Worked with a team to resolve problems',
                  'Improve operations & exceptional hard work to qualify each round with least problems'
                ]
              },
              {
                title: 'Minor Project: Joining of Pipes via Friction Stir Welding (FSW)',
                description: 'Designed the tool, fixtures on the Central Lathe machine.',
                details: [
                  'Performed the run on the pipes by the help of a vertical milling machine',
                  'Uses L4 combination'
                ]
              },
              {
                title: 'Major Project: Study of Grain Boundaries of Welded Joints',
                description: 'Study and analysis of welded joints through grain boundary examination.',
                details: [
                  'Sectioned samples via Wire EDM',
                  'Created program in AutoCAD',
                  'Sent to wire EDM for cutting',
                  'Polished and etched the samples'
                ]
              }
            ].map((project, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                  <CardDescription className="text-base">{project.description}</CardDescription>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-fit p-0 h-auto text-primary hover:text-primary/80"
                    onClick={() => toggleProjects(index)}
                  >
                    {expandedProjects.has(index) ? (
                      <>
                        Show less <ChevronUp className="w-4 h-4 ml-2" />
                      </>
                    ) : (
                      <>
                        Show details <ChevronDown className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </CardHeader>
                {expandedProjects.has(index) && (
                  <CardContent>
                    <ul className="space-y-2 text-sm text-muted-foreground list-disc list-inside">
                      {project.details.map((detail, idx) => (
                        <li key={idx}>{detail}</li>
                      ))}
                    </ul>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Publications */}
      <section className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-primary" />
            Publications
          </h2>
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <FileText className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-2">Weldability of Duplex Stainless Steel</h3>
                    <p className="text-sm text-muted-foreground">
                      E3S Web Conf. Volume 309, 2021 - 3rd International Conference on Design and Manufacturing Aspects for Sustainable Energy (ICMED-ICMPC 2021) · Oct 7, 2021
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </section>

      {/* Professional Memberships */}
      <section className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <Users className="w-8 h-8 text-primary" />
            Professional Memberships
          </h2>
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              'Engineers Australia - Member at Engineers Australia & Sustainable Engineering Society',
              'National Society of Professional Engineers',
              'Institution of Mechanical Engineers',
              'International Association of Engineers'
            ].map((membership, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <p className="text-sm font-medium">{membership}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Academic Achievements and Awards */}
      <section className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <Award className="w-8 h-8 text-primary" />
            Academic Achievements and Awards
          </h2>
          <div className="max-w-4xl mx-auto space-y-4">
            {[
              'President\'s Awardee - Government of India',
              'Participated in the Government Science Exhibition in 2018',
              'Simulation research work on drawing of Hollow tubes using Ansys and SolidWorks',
              'Project: Water - Established a common drinking water facility at university adopted village',
              'Captain of the Athletics Team representing NSUT at 80th All India Inter-University Championship',
              'Felicitated by the Hon\'ble Vice-Chancellor NSUT, for Community awareness work',
              'Received an All-India NSS Yuva Yodha Award for exemplary leadership, felicitated by Regional Director- NSS and Hon\'ble Vice-Chancellor, Dean Student Welfare, and University Program Coordinator'
            ].map((achievement, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow border-l-4 border-l-primary">
                <CardContent className="pt-6">
                  <p className="text-sm font-medium flex items-center gap-2">
                    <Award className="w-4 h-4 text-primary" />
                    {achievement}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Extracurricular Activities and Achievements */}
      <section className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <Users className="w-8 h-8 text-primary" />
            Extracurricular Activities and Achievements
          </h2>
          <div className="max-w-4xl mx-auto space-y-6">
            {[
              {
                role: 'President, National Service Scheme NSUT',
                period: 'Jan\'20 - Apr\'21',
                achievements: [
                  'Established formal relationships with more than 10 NSS units of different Colleges',
                  'Handled the conduct of more than 150 events in both online and offline events',
                  'Organized various national level seminars with more than 5000 participants',
                  'Developed & maintained an open-source crowd-source platform during the 2nd Wave of COVID, helping more than 100 beneficiaries'
                ]
              },
              {
                role: 'State Head- Delhi, NPC',
                period: '2024 – Present',
                achievements: [
                  'Hosted more than 10 programs in the field of Youth empowerment, health, community service',
                  'Recently concluded a day long India Russia Youth Dialogue session',
                  'Joined by more than 500 youth from pan India, cited by the Russian Embassy in India'
                ]
              }
            ].map((activity, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <CardTitle className="text-xl">{activity.role}</CardTitle>
                    <Badge variant="secondary">{activity.period}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground list-disc list-inside">
                    {activity.achievements.map((achievement, idx) => (
                      <li key={idx}>{achievement}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t mt-16 bg-muted/30">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4">Let's Connect</h3>
            <p className="text-muted-foreground mb-6">
              Open to opportunities in mechanical and reliability engineering roles in the Australian mining sector.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" onClick={() => window.open('mailto:anujphalswal@gmail.com')}>
                <Mail className="w-5 h-5 mr-2" />
                Get in Touch
              </Button>
              <Button size="lg" variant="outline" onClick={() => window.open('tel:+918860232251')}>
                <Phone className="w-5 h-5 mr-2" />
                Call Me
              </Button>
            </div>
            <Separator className="my-8" />
            <div className="text-sm text-muted-foreground space-y-2">
              <p>Anuj Phalswal • Mechanical/Production Engineer</p>
              <p>President's Awardee - Government of India</p>
              <p className="flex items-center justify-center gap-4 mt-4">
                <a href="mailto:anujphalswal@gmail.com" className="hover:text-foreground transition-colors">
                  anujphalswal@gmail.com
                </a>
                <span>•</span>
                <a href="tel:+918860232251" className="hover:text-foreground transition-colors">
                  +91-8860232251
                </a>
              </p>
            </div>
            <Separator className="my-8" />
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Anuj Phalswal. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
