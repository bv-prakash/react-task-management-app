import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/_main.scss'
import './styles/tailwind.css';

import App from './App.jsx'
import AuthContext from './context/AuthContext'
import TaskContext from './context/TaskContext.jsx';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <AuthContext>
            <TaskContext>
                <App />
            </TaskContext>
        </AuthContext>
    </StrictMode>,
)
