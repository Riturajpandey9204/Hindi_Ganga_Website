import HeadSEO from '../components/SEO'
import siteConfig from '../config/siteConfig'

export default function About() {
  return (
    <div className="container mx-auto px-4 py-8">
      <HeadSEO title={`About - ${siteConfig.siteName}`} description={siteConfig.description} />
      <h1 className="text-3xl font-bold">About the Tutor</h1>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="col-span-2">
          <p className="text-gray-800">{siteConfig.tutor.bio}</p>
          <h3 className="mt-4 font-semibold">Teaching Philosophy</h3>
          <p className="text-gray-700 mt-2">Focus on concept clarity, building confidence and exam strategies. Lessons are interactive and adapted to each student's learning pace.</p>
          <h3 className="mt-4 font-semibold">Why Students Enjoy Learning</h3>
          <ul className="list-disc list-inside mt-2 text-gray-700">
            <li>Clear explanations</li>
            <li>Interactive practice</li>
            <li>Personalized homework</li>
            <li>Regular progress tracking</li>
            <li>Flexible scheduling</li>
          </ul>
        </div>
        <div className="bg-white rounded shadow p-6">
          <h4 className="font-semibold">Experience</h4>
          <p className="mt-2">{siteConfig.tutor.experience}</p>
          <h4 className="mt-4 font-semibold">Location</h4>
          <p className="mt-2">{siteConfig.location}</p>
          <h4 className="mt-4 font-semibold">Qualifications</h4>
          <p className="mt-2 text-sm text-gray-600">[Edit siteConfig.js to add qualifications]</p>
        </div>
      </div>
    </div>
  )
}
