import HeadSEO from '../components/SEO'
import SubjectCard from '../components/SubjectCard'

export default function Subjects(){
  const subjects = [
    { key: 'math', title: 'Mathematics', icon: '∑', desc: 'Concept-first approach to arithmetic, algebra, geometry.' },
    { key: 'science', title: 'Science', icon: '🔬', desc: 'Interactive experiments and conceptual clarity.' },
    { key: 'english', title: 'English', icon: '✍️', desc: 'Reading, writing and grammar with confidence.' },
    { key: 'hindi', title: 'Hindi', icon: '📚', desc: 'Language skills and literature.' },
    { key: 'cs', title: 'Computer Science', icon: '💻', desc: 'Foundations of computing and coding.' }
  ]
  return (
    <div className="container mx-auto px-4 py-8">
      <HeadSEO title="Subjects" description="Subjects offered" />
      <h1 className="text-3xl font-bold">Subjects Offered</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {subjects.map(s => <SubjectCard key={s.key} {...s} />)}
      </div>
    </div>
  )
}
