import React from 'react'
import { Link } from 'react-router-dom'

export default function LinkWrapper({ to, children, className = '' }) {
    return <Link to={to} className={`${className}`}>{ children }</Link>
}
