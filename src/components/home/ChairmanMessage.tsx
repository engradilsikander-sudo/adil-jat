import { useId, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { BRAND } from '../../lib/branding'
import { CHAIRMAN_PHOTO, chairmanCopy } from '../../lib/chairman-i18n'
import { useI18n } from '../../lib/i18n'

export function ChairmanMessage() {
  const { language, direction } = useI18n()
  const text = chairmanCopy[language]
  const [expanded, setExpanded] = useState(false)
  const detailsId = useId()
  const toggleRef = useRef<HTMLButtonElement>(null)

  function collapseFromEnd() {
    setExpanded(false)
    toggleRef.current?.focus()
  }

  return (
    <section className="welcome-chairman" aria-labelledby="chairman-heading" lang={language} dir={direction}>
      <header className="chairman-heading">
        <p className="chairman-eyebrow">{text.eyebrow}</p>
        <h2 id="chairman-heading">{text.title}</h2>
      </header>
      <div className="chairman-body">
        <figure className="chairman-profile">
          <div className="chairman-portrait">
            <img src={CHAIRMAN_PHOTO} alt={text.photoAlt} width={1122} height={1402} decoding="async" />
          </div>
          <figcaption>
            <strong className="chairman-name">{text.name}</strong>
            <span className="chairman-role">{text.designation}</span>
            <span className="chairman-org">{BRAND.localizedName[language]}</span>
          </figcaption>
        </figure>
        <div className="chairman-content">
          <p className="chairman-greeting">{text.greeting}</p>
          <p>{text.paragraphs[0]}</p>
          <button
            ref={toggleRef}
            type="button"
            className="chairman-toggle"
            aria-expanded={expanded}
            aria-controls={detailsId}
            onClick={() => setExpanded(value => !value)}
          >
            {expanded ? text.showLess : text.readMore}
            <ChevronDown size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div id={detailsId} className="chairman-content chairman-details" hidden={!expanded}>
        {text.paragraphs.slice(1).map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        <p className="chairman-motto">{text.motto}</p>
        <button
          type="button"
          className="chairman-toggle chairman-toggle--end"
          aria-expanded={expanded}
          aria-controls={detailsId}
          onClick={collapseFromEnd}
        >
          {text.showLess}
          <ChevronDown size={18} aria-hidden="true" />
        </button>
      </div>
    </section>
  )
}
