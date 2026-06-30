import { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import ReportIssue from './pages/ReportIssue'
import IssueTracker from './pages/IssueTracker'
import Dashboard from './pages/Dashboard'
import Leaderboard from './pages/Leaderboard'

const SAMPLE_ISSUES = [
  { id: '1', category: 'Pothole', severity: 'Critical', location: 'MG Road, Near Bus Stand', description: 'Large pothole causing accidents', department: 'Roads Department', status: 'In Progress', reporterName: 'Rahul S', reporterPoints: 20, verifications: 14, priorityScore: 88, safetyRisk: true, estimatedAffected: 'entire street', createdAt: '2026-06-20', image: null },
  { id: '2', category: 'Garbage Dump', severity: 'High', location: 'Sector 4 Park', description: 'Garbage overflowing near children park', department: 'Sanitation', status: 'Reported', reporterName: 'Priya M', reporterPoints: 35, verifications: 8, priorityScore: 72, safetyRisk: false, estimatedAffected: '50+ residents', createdAt: '2026-06-22', image: null },
  { id: '3', category: 'Broken Streetlight', severity: 'Medium', location: 'College Road', description: 'Three streetlights not working since a week', department: 'Electricity Board', status: 'Resolved', reporterName: 'Amit K', reporterPoints: 55, verifications: 5, priorityScore: 60, safetyRisk: true, estimatedAffected: '200m stretch', createdAt: '2026-06-15', image: null },
  { id: '4', category: 'Water Leakage', severity: 'High', location: 'Civil Lines', description: 'Underground pipe burst, water wasting', department: 'Water Supply', status: 'Assigned', reporterName: 'Sneha R', reporterPoints: 40, verifications: 11, priorityScore: 80, safetyRisk: false, estimatedAffected: '3 blocks', createdAt: '2026-06-25', image: null },
]

const SAMPLE_USERS = [
  { id: '1', name: 'Priya Mehta', level: 'Community Hero', points: 340, badge: '🏆', issues: 17, verified: 28 },
  { id: '2', name: 'Amit Kumar', level: 'Guardian', points: 280, badge: '🛡️', issues: 14, verified: 20 },
  { id: '3', name: 'Sneha Rao', level: 'Volunteer', points: 195, badge: '⭐', issues: 9, verified: 15 },
  { id: '4', name: 'Rahul Singh', level: 'Citizen', points: 120, badge: '🌱', issues: 6, verified: 8 },
  { id: '5', name: 'You', level: 'Citizen', points: 20, badge: '🌱', issues: 1, verified: 0 },
]

export default function App() {
  const [page, setPage] = useState('home')
  const [issues, setIssues] = useState(SAMPLE_ISSUES)
  const [users, setUsers] = useState(SAMPLE_USERS)

  function addIssue(issue) {
    setIssues(prev => [issue, ...prev])
    setUsers(prev => prev.map(u =>
      u.name === 'You' ? { ...u, points: u.points + 20, issues: u.issues + 1 } : u
    ))
  }

  function updateIssueStatus(id, status) {
    setIssues(prev => prev.map(i => i.id === id ? { ...i, status } : i))
  }

  function verifyIssue(id) {
    setIssues(prev => prev.map(i =>
      i.id === id ? { ...i, verifications: i.verifications + 1 } : i
    ))
    setUsers(prev => prev.map(u =>
      u.name === 'You' ? { ...u, points: u.points + 10, verified: u.verified + 1 } : u
    ))
  }

  const pages = { home: Home, report: ReportIssue, tracker: IssueTracker, dashboard: Dashboard, leaderboard: Leaderboard }
  const PageComponent = pages[page] || Home

  return (
    <div>
      <Navbar page={page} setPage={setPage} />
      <PageComponent
        issues={issues}
        users={users}
        addIssue={addIssue}
        updateIssueStatus={updateIssueStatus}
        verifyIssue={verifyIssue}
        setPage={setPage}
      />
    </div>
  )
}