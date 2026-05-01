import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Welcome to Task Manager
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          A full-stack application built with Next.js and MongoDB
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">
                API Test Environment
              </p>
              <div className="rounded-md bg-blue-50 p-4">
                <div className="flex">
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-blue-800">
                      Users Endpoint
                    </h3>
                    <div className="mt-2 text-sm text-blue-700">
                      <p>
                        Visit the API route to test MongoDB connection:
                      </p>
                      <Link 
                        href="/api/users" 
                        className="mt-3 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                      >
                        View API Response
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <h3 className="text-lg leading-6 font-medium text-gray-900">
                Project Structure
              </h3>
              <ul className="mt-4 space-y-3">
                <li className="flex items-center text-sm text-gray-500">
                  <span className="h-6 w-6 rounded-md bg-gray-100 flex items-center justify-center mr-3 font-mono text-xs">/</span>
                  <span className="font-medium text-gray-900 mr-2">app/</span> Next.js App Router
                </li>
                <li className="flex items-center text-sm text-gray-500">
                  <span className="h-6 w-6 rounded-md bg-gray-100 flex items-center justify-center mr-3 font-mono text-xs">/</span>
                  <span className="font-medium text-gray-900 mr-2">components/</span> UI Components
                </li>
                <li className="flex items-center text-sm text-gray-500">
                  <span className="h-6 w-6 rounded-md bg-gray-100 flex items-center justify-center mr-3 font-mono text-xs">/</span>
                  <span className="font-medium text-gray-900 mr-2">lib/</span> Utilities (mongodb.js)
                </li>
                <li className="flex items-center text-sm text-gray-500">
                  <span className="h-6 w-6 rounded-md bg-gray-100 flex items-center justify-center mr-3 font-mono text-xs">/</span>
                  <span className="font-medium text-gray-900 mr-2">models/</span> Mongoose Schemas
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
