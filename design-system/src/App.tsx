import '../build/css/theme-light.css'
import '../build/css/theme-dark.css'

import { Navigate, Route, Routes, useNavigate } from 'react-router-dom'

import { componentRoutes } from './routes'
import { HomePage } from "./pages/Home"
import { ComponentPage } from "./pages/Component"
import { Button } from "./components/Button"

import '../build/css/theme-light.css'
import '../build/css/theme-dark.css'

import { useTheme } from './theme/ThemeProvider'

const nextThemeLabel = {
	light: 'dark',
	dark: 'light',
} as const

export default function App() {
	const navigate = useNavigate()
	const { theme, toggleTheme } = useTheme()

	const isHomePage = window.location.pathname === '/';
	
	return (
		<>
		
		<div style={{ padding: '1rem 0', display: 'flex', justifyContent: 'space-between' }}>
			<div>
				{ !isHomePage && <Button size='small' onClick={() => navigate(-1)} >Voltar</Button> }
			</div>				
				<Button
					size='small'
					aria-label={`Switch to ${nextThemeLabel[theme]} theme`}
					onClick={toggleTheme}
				>
					Toggle theme
			</Button>
		</div>
		
		<Routes>
			<Route path='/' element={<HomePage />} />
			{componentRoutes.map((route) => (
				<Route
					key={route.path}
					path={`/${route.path}`}
					element={
						<ComponentPage title={route.title}>
							{route.component}
						</ComponentPage>
					}
				/>
			))}
			<Route path='*' element={<Navigate to='/' replace />} />
		</Routes>
		</>
	)
}

