import React, { useState } from 'react'

export default function App(){
  const [view, setView] = useState('landing')
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {view === 'landing' && (
        <div className="max-w-md mx-auto text-center">
          <h1 className="text-3xl font-bold mb-4">Get-Work (Preview)</h1>
          <p className="text-gray-600 mb-6">Minimal runnable version.</p>
          <div className="space-y-3">
            <button className="w-full py-2 bg-orange-600 text-white rounded" onClick={()=>setView('give')}>Give Work</button>
            <button className="w-full py-2 bg-gray-800 text-white rounded" onClick={()=>setView('take')}>Take Work</button>
          </div>
        </div>
      )}
      {view === 'give' && (
        <div className="max-w-md mx-auto">
          <button onClick={()=>setView('landing')} className="mb-4 text-sm">← Back</button>
          <h2 className="text-xl font-bold mb-2">Post a Job</h2>
          <input className="w-full p-2 border rounded mb-2" placeholder="Title"/>
          <textarea className="w-full p-2 border rounded mb-2" placeholder="Description"></textarea>
          <button className="w-full py-2 bg-orange-600 text-white rounded">Post</button>
        </div>
      )}
      {view === 'take' && (
        <div className="max-w-md mx-auto">
          <button onClick={()=>setView('landing')} className="mb-4 text-sm">← Back</button>
          <h2 className="text-xl font-bold mb-2">Jobs</h2>
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-bold">Sample Job</h3>
            <p className="text-sm text-gray-600">Fix kitchen cabinet</p>
          </div>
        </div>
      )}
    </div>
  )
}
