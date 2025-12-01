import { useEffect, useState } from 'react'

interface LoadingScreenProps {
  isLoading: boolean
  children: React.ReactNode
}

const LoadingScreen = ({ isLoading, children }: LoadingScreenProps) => {
  const [showLoading, setShowLoading] = useState(true)

  useEffect(() => {
    if (!isLoading) {
      // Delay hiding loading screen for smooth transition
      const timer = setTimeout(() => {
        setShowLoading(false)
      }, 500)
      return () => clearTimeout(timer)
    } else {
      setShowLoading(true)
    }
  }, [isLoading])

  if (showLoading && isLoading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="text-center">
          {/* Animated Logo/Brand */}
          <div className="mb-8">
            <div className="relative mx-auto h-20 w-20">
              <div className="absolute inset-0 animate-ping rounded-full bg-blue-500 opacity-20"></div>
              <div className="relative flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg">
                <svg
                  className="h-12 w-12 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Brand Name */}
          <h1 className="mb-2 text-3xl font-bold text-gray-800">
            Marketplace
          </h1>
          <p className="mb-8 text-sm text-gray-600">Discover amazing products</p>

          {/* Loading Spinner */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="h-16 w-16 animate-spin rounded-full border-4 border-gray-200 border-t-blue-500"></div>
              <div className="absolute inset-0 h-16 w-16 animate-spin rounded-full border-4 border-transparent border-r-purple-500" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
            </div>
          </div>

          {/* Loading Text */}
          <p className="mt-8 text-sm font-medium text-gray-500 animate-pulse">
            Loading...
          </p>
        </div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-1/2 -left-1/2 h-full w-full animate-pulse rounded-full bg-blue-200 opacity-20 blur-3xl"></div>
          <div className="absolute -bottom-1/2 -right-1/2 h-full w-full animate-pulse rounded-full bg-purple-200 opacity-20 blur-3xl" style={{ animationDelay: '1s' }}></div>
        </div>
      </div>
    )
  }

  return <>{children}</>
}

export default LoadingScreen













