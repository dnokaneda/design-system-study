import { Link } from 'react-router-dom'

import { componentRoutes } from '../../routes'

export function HomePage() {
	return (
		<>
			{componentRoutes.map((route) => (
				<h1 key={route.path}>
					<Link to={`/${route.path}`}>{route.title}</Link>
				</h1>
			))}
		</>
	)
}
