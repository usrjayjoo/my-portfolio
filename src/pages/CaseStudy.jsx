import { Link, useLocation, useParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { caseStudies } from '../data/content'

export default function CaseStudy() {
  const { slug } = useParams()
  const { pathname } = useLocation()
  const key = slug || pathname.split('/').filter(Boolean).pop()
  const study = caseStudies[key]

  if (!study) {
    return (
      <div className="space-y-4 pt-12">
        <h1 className="text-3xl font-light">Page not found</h1>
        <Link to="/" className="text-sm text-gray-500 hover:text-gray-900">Back to Home</Link>
      </div>
    )
  }

  return (
    <article className="space-y-6">
      <PageHeader title={study.title} lede={study.subtitle} />
      <p className="text-[11px] font-bold tracking-[0.18em] text-gray-400 uppercase">{study.kicker}</p>
      <img src={study.image} alt={study.alt} className="w-full rounded-xl border border-gray-200 object-cover dark:border-gray-700" />
      <div className="space-y-4">
        {study.paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-sm leading-7 text-gray-600 sm:text-base dark:text-gray-400">{paragraph}</p>
        ))}
      </div>
    </article>
  )
}
