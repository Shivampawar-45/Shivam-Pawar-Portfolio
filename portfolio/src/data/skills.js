
import { FaJava } from 'react-icons/fa'
import {
  SiJavascript,
  SiHtml5,
  SiCss,
  SiMysql,
  SiIntellijidea,
  SiReact,
  SiMongodb,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import { Component, Database, Code2, Server } from 'lucide-react'

/**
 * Skills grouped according to the updated resume.
 * No proficiency percentages or additional technologies.
 */
export const skillGroups = [
  {
    id: 'languages',
    number: '01',
    title: 'Programming Languages',
    skills: [
      { name: 'Java', icon: FaJava, primary: true },
      { name: 'JavaScript', icon: SiJavascript },
    ],
  },
  {
    id: 'frontend',
    number: '02',
    title: 'Frontend Development',
    skills: [
      { name: 'HTML5', icon: SiHtml5 },
      { name: 'CSS3', icon: SiCss },
      { name: 'React.js', icon: SiReact },
    ],
  },
  {
    id: 'backend',
    number: '03',
    title: 'Backend Development',
    skills: [
      { name: 'JDBC', icon: Database },
      { name: 'Servlets', icon: Server },
      { name: 'JSP', icon: Code2 },
      { name: 'Hibernate', icon: Database },
      { name: 'Spring', icon: Component },
    ],
  },
  {
    id: 'database',
    number: '04',
    title: 'Database Management',
    skills: [
      { name: 'MySQL', icon: SiMysql },
      { name: 'PL/SQL', icon: Database },
      { name: 'MongoDB', icon: SiMongodb },
    ],
  },
  {
    id: 'tools',
    number: '05',
    title: 'Development Tools',
    skills: [
      { name: 'VS Code', icon: VscVscode },
      { name: 'IntelliJ IDEA', icon: SiIntellijidea },
      { name: 'Eclipse', icon: Code2 },
    ],
  },
  {
    id: 'core-concepts',
    number: '06',
    title: 'Core Concepts',
    skills: [
      { name: 'Object-Oriented Programming (OOP)', icon: Component },
      { name: 'Data Structures & Algorithms (DSA)', icon: Code2 },
    ],
  },
]
