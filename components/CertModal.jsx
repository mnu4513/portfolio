export default function CertModal({ cert, onClose }) {
  if (!cert) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60" onClick={onClose}/>
      <div className="relative w-11/12 max-w-4xl bg-white dark:bg-gray-900 rounded">
        <div className="p-3 flex items-center justify-between">
          <h3 className="font-medium">{cert.title}</h3>
          <div className="flex gap-2">
            <a href={cert.verify} target="_blank" rel="noreferrer" className="underline">Verify</a>
            <button onClick={onClose} className="px-2">Close</button>
          </div>
        </div>
        <iframe src={cert.pdf} className="w-full h-[70vh] border-t" />
      </div>
    </div>
  )
}
