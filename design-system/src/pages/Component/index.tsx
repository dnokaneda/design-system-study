
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface ComponentPageProps {
	title: string
	children: ReactNode
}

export function ComponentPage({ title, children }: ComponentPageProps) {
	return (
		<>
			<h1>
				<Link to='/'>{title}</Link>
			</h1>
			{children}
		</>
	)
}
