'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function HomePage() {
  const [clicked, setClicked] = useState(false)

  const handleButtonClick = () => {
    setClicked(true)
    setTimeout(() => setClicked(false), 2000)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <Card className="backdrop-blur-sm bg-white/80 border-0 shadow-2xl">
          <CardHeader className="text-center space-y-4 pb-8">
            <div className="mx-auto w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-3xl font-bold text-white">👋</span>
            </div>
            <CardTitle className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Hello, World!
            </CardTitle>
            <CardDescription className="text-xl text-gray-600 leading-relaxed">
              Welcome to your beautiful Next.js application
            </CardDescription>
          </CardHeader>
          
          <CardContent className="text-center space-y-8">
            <div className="space-y-4">
              <p className="text-lg text-gray-700 leading-relaxed">
                This is a simple yet elegant Hello World application built with modern web technologies.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                <div className="p-4 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200">
                  <h3 className="font-semibold text-blue-800 mb-2">Next.js 15</h3>
                  <p className="text-sm text-blue-600">React framework with server-side rendering</p>
                </div>
                
                <div className="p-4 rounded-lg bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200">
                  <h3 className="font-semibold text-purple-800 mb-2">Tailwind CSS</h3>
                  <p className="text-sm text-purple-600">Utility-first CSS framework</p>
                </div>
                
                <div className="p-4 rounded-lg bg-gradient-to-br from-indigo-50 to-indigo-100 border border-indigo-200">
                  <h3 className="font-semibold text-indigo-800 mb-2">TypeScript</h3>
                  <p className="text-sm text-indigo-600">Type-safe JavaScript development</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Button 
                onClick={handleButtonClick}
                size="lg"
                className={`px-8 py-3 text-lg font-medium transition-all duration-300 ${
                  clicked 
                    ? 'bg-green-500 hover:bg-green-600 scale-105' 
                    : 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 hover:scale-105'
                } shadow-lg hover:shadow-xl`}
              >
                {clicked ? '✨ Hello there!' : 'Say Hello!'}
              </Button>
              
              {clicked && (
                <p className="mt-4 text-green-600 font-medium animate-bounce">
                  Great to meet you! 🎉
                </p>
              )}
            </div>
            
            <div className="pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-500">
                Built with ❤️ using modern web technologies
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}