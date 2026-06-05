import HeadSEO from '../../components/SEO'

export default function Blog(){
  return (
    <div className="container mx-auto px-4 py-8">
      <HeadSEO title="Blog" description="Articles and educational resources" />
      <h1 className="text-3xl font-bold">Blog & Resources</h1>
      <p className="mt-4 text-gray-700">This section will contain educational articles, teaching tips, exam strategies, and resources for students and parents.</p>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded shadow p-6">
          <h3 className="font-semibold">Article 1</h3>
          <p className="mt-2 text-gray-600">Coming soon...</p>
        </div>
        <div className="bg-white rounded shadow p-6">
          <h3 className="font-semibold">Article 2</h3>
          <p className="mt-2 text-gray-600">Coming soon...</p>
        </div>
      </div>
    </div>
  )
}
