import type { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
  title: 'Dashboard | RishtaMaker',
  robots: {
    index: false,
    follow: false,
  },
}

const Dashboard = () => {
  return (
    <div>
      This is my dashboard page
    </div>
  )
}

export default Dashboard
