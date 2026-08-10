import { FaJava } from 'react-icons/fa'
import { SiJavascript, SiHtml5, SiCss, SiMysql, SiIntellijidea } from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import { Component } from 'lucide-react'

/**
 * Skills grouped by category, sourced directly from the resume — no
 * proficiency levels, percentages, or unlisted technologies. The
 * Skills section maps over this list and renders one card per skill;
 * adding or removing a skill only requires editing this file.
 *
 * `icon` holds the component reference itself (not JSX), same pattern
 * as data/social.js — consumers decide how to size/render it.
 */
export const skillGroups = [
  {
    id: 'languages',
    number: '01',
    title: 'Languages',
    skills: [
      { name: 'Java', icon: FaJava, primary: true },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'HTML', icon: SiHtml5 },
      { name: 'CSS', icon: SiCss },
    ],
  },
  {
    id: 'core-concepts',
    number: '02',
    title: 'Core Concepts',
    skills: [{ name: 'Object-Oriented Programming (OOP)', icon: Component }],
  },
  {
    id: 'database',
    number: '03',
    title: 'Database',
    skills: [{ name: 'MySQL', icon: SiMysql }],
  },
  {
    id: 'tools',
    number: '04',
    title: 'Development Tools',
    skills: [
      { name: 'VS Code', icon: VscVscode },
      { name: 'IntelliJ IDEA', icon: SiIntellijidea },
    ],
  },
]
