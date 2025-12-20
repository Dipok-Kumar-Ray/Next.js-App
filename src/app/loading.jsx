import React from 'react'

export default function LoadingPage() {
  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <div className="flex flex-col items-center gap-4">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"></div>
        <p className="text-lg font-semibold text-gray-700">
          Loading, please wait...
        </p>
      </div>
    </div>
  )
}
