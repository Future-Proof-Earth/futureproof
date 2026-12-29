import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import QuestionMap from '../components/QuestionMap'
import QuestionPath from '../components/QuestionPath'
import { wealthTaxQuestions } from '../data/wealthTaxQuestions'
import { buildTree, waitingCount } from '../utils/questionTree'
import '../styles/questions.css'

const tree = buildTree(wealthTaxQuestions)
const plural = (count, one, many) => (count === 1 ? one : many)

function DecisionExplorer() {
  const [currentId, setCurrentId] = useState(tree.topId)
  const [opened, setOpened] = useState(new Set())
  const [vote, setVote] = useState(null)
  const result = useRef(null)
  const waiting = waitingCount(tree, opened)

  const open = id => {
    setCurrentId(id)
    if (id !== tree.topId) setOpened(new Set([...opened, id]))
  }

  useEffect(() => {
    if (!vote) return
    result.current.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [vote])

  return (
    <div className="main-container decision-explorer">
      <div className="demo-header">
        <h1 className="demo-title">Decision Explorer</h1>
        <p className="demo-description">
          Navigate the complexity behind major policy decisions. Vote whenever you like, or open a question and see where it leads.
        </p>
      </div>

      {vote ? (
        <section className="question-panel">
          <h2 className="question-current" ref={result} tabIndex={-1}>You voted {vote.toLowerCase()}</h2>
          <p className="question-count" role="status">
            You opened <strong>{opened.size}</strong> of <strong>{tree.total}</strong> questions.
          </p>
          <QuestionMap tree={tree} opened={opened} />
          {opened.size > 0 && (
            <>
              <h3 className="map-list-title" id="opened-questions">The ones you opened</h3>
              <ul className="map-list" aria-labelledby="opened-questions">
                {tree.nodes.filter(node => opened.has(node.id)).map(({ id, text }) => <li key={id}>{text}</li>)}
              </ul>
            </>
          )}
          <p className="map-ending">
            Nobody can go down every one of these, on every issue. So how do we make good decisions anyway?
          </p>
          <div className="map-actions">
            <Link className="vote-button" to="/future-proofing-governance">Read one idea</Link>
            <button type="button" className="question-back" onClick={() => setVote(null)}>Back to the questions</button>
          </div>
        </section>
      ) : (
        <section className="question-panel">
          <QuestionPath tree={tree} currentId={currentId} opened={opened} onOpen={open} />
          <p className="question-count" role="status">
            You&apos;ve opened <strong>{opened.size}</strong> {plural(opened.size, 'question', 'questions')}.{' '}
            There {plural(waiting, 'is', 'are')} <strong>{waiting}</strong> more in front of you.
          </p>
          <div className="vote" role="group" aria-label={`Vote: ${tree.byId[tree.topId].text}`}>
            <span>Ready to vote? {currentId !== tree.topId && tree.byId[tree.topId].text}</span>
            {['Yes', 'No'].map(answer => (
              <button key={answer} type="button" className="vote-button" onClick={() => setVote(answer)}>{answer}</button>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

export default DecisionExplorer
