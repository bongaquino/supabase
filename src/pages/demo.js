import { useAuth } from '../hooks/useAuth'
import AuthForm from '../components/AuthForm'
import SimpleDemo from '../components/SimpleDemo'

export default function DemoPage() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading demo...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-4">
              <a href="/" className="text-blue-600 hover:text-blue-800">
                ← Back to Dashboard
              </a>
              <h1 className="text-2xl font-bold text-gray-900">Supabase Full Demo</h1>
            </div>
            {user && (
              <div className="text-sm text-gray-600">
                Logged in as: {user.email}
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="py-10">
        {user ? <SimpleDemo /> : <AuthForm />}
      </main>
    </div>
  )
}
