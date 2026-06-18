import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

// Import TanStack Query structures
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

// Initialize a QueryClient context engine
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: false,
    },
  },
});

// Force Mock Service Worker (MSW) to launch in production so the hosted link works
async function enableMocking() {
  try {
    const { worker } = await import('./mocks/browser')
    // serviceWorker.url option explicitly points to your domain root asset
    await worker.start({ 
      onUnhandledRequest: 'bypass',
      serviceWorker: {
        url: '/mockServiceWorker.js' 
      }
    })
  } catch (err) {
    console.warn("MSW failed to start, launching UI in standby mode:", err)
  }
}

// Wrap <App /> inside the Context Provider before rendering onto the DOM node
enableMocking().then(() => {
  const rootElement = document.getElementById('root') || document.body;
  
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </React.StrictMode>,
  )
})