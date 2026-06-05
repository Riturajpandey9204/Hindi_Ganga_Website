import siteConfig from '../config/siteConfig'

export default function Footer(){
  return (
    <footer className="mt-12 bg-white border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <div className="font-bold text-lg text-brandBlue">{siteConfig.siteName}</div>
            <p className="text-sm text-gray-600 mt-2">Personalized online learning for students worldwide.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Quick Links</h4>
            <ul className="space-y-1 text-sm">
              <li><a href="/" className="hover:text-brandBlue">Home</a></li>
              <li><a href="/about" className="hover:text-brandBlue">About</a></li>
              <li><a href="/subjects" className="hover:text-brandBlue">Subjects</a></li>
              <li><a href="/contact" className="hover:text-brandBlue">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Follow Us</h4>
            <div className="flex gap-3">
              <a href={siteConfig.social.facebook} className="hover:text-brandBlue">Facebook</a>
              <a href={siteConfig.social.instagram} className="hover:text-brandBlue">Instagram</a>
              <a href={siteConfig.social.linkedin} className="hover:text-brandBlue">LinkedIn</a>
            </div>
          </div>
        </div>
        <div className="border-t mt-6 pt-4 text-center text-sm text-gray-600">
          © {new Date().getFullYear()} {siteConfig.siteName}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
