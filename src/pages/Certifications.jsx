import PageHeader from '../components/PageHeader'
import certs from '../data/certs.json'

export default function Certifications() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Certifications"
        lede="Training I finish will be listed here. Nothing is added yet."
      />
      <div className="space-y-4">
        {certs.map((cert) => (
          <article key={cert.title} className="grid items-center gap-4 rounded-xl border border-dashed border-gray-200 p-4 sm:grid-cols-[96px_1fr] dark:border-gray-700">
            <img
              src={encodeURI(`/images/certifications/${cert.image}`)}
              alt={cert.title}
              className="h-16 w-24 rounded-md border border-gray-200 object-contain dark:border-gray-700"
            />
            <div>
              <p className="text-xs font-medium text-gray-400">{cert.dates}</p>
              <h2 className="mt-1 text-base font-semibold text-gray-900 dark:text-white">{cert.title}</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">{cert.issuer}</p>
              {cert.credentialUrl && (
                <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex text-[11px] font-bold tracking-[0.16em] text-gray-500 uppercase hover:text-gray-900 dark:hover:text-white">
                  View credential
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
