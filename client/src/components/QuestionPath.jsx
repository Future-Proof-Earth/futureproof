import { useEffect, useRef } from 'react'
import { pathTo } from '../utils/questionTree'

function QuestionPath({ tree, currentId, opened, onOpen }) {
  const heading = useRef(null)
  const shownId = useRef(currentId)
  const above = pathTo(tree, currentId).slice(0, -1)
  const current = tree.byId[currentId]

  useEffect(() => {
    if (shownId.current === currentId) return
    shownId.current = currentId
    heading.current.focus({ preventScroll: true })
    heading.current.scrollIntoView({ block: 'center' })
  }, [currentId])

  return (
    <div className="question-path">
      {above.length > 0 && (
        <nav aria-label="Your path">
          <ol className="path-above">
            {above.map(({ id, text }) => (
              <li key={id}><button type="button" onClick={() => onOpen(id)}>{text}</button></li>
            ))}
          </ol>
        </nav>
      )}
      <h2 className="question-current" ref={heading} tabIndex={-1}>{current.text}</h2>
      {current.leadsTo.length > 0 ? (
        <>
          <p className="question-hint" id="leads-to">This leads to:</p>
          <ul className="question-list" aria-labelledby="leads-to">
            {current.leadsTo.map(id => (
              <li key={id}>
                <button type="button" className="question" data-question={tree.byId[id].text} onClick={() => onOpen(id)}>
                  <span>{tree.byId[id].text}</span>
                  {opened.has(id) && <span className="question-opened">opened</span>}
                </button>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <div className="question-end">
          <p>This one keeps going. We stopped writing here.</p>
          <button type="button" className="question-back" onClick={() => onOpen(current.parent)}>Go back up</button>
        </div>
      )}
    </div>
  )
}

export default QuestionPath
