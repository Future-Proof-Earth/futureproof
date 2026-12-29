import { Fragment, useState } from 'react'
import FactSheet from '../components/FactSheet'
import { leftRightArticles, authLibArticles } from '../data/articles'
import { FACTS } from '../data/narrativeFacts'
import '../styles/narrative.css'

const ARTICLE_SETS = [
  {
    key: 'leftRight',
    label: 'Left ⟷ Right',
    data: leftRightArticles,
    spectrumLabels: { left: 'Far Left', center: 'Neutral', right: 'Far Right' },
    ideologyLabels: value => {
      if (value === 0) return 'Neutral'
      if (value <= -4) return 'Far Left'
      if (value <= -2) return 'Left'
      if (value >= 4) return 'Far Right'
      if (value >= 2) return 'Right'
      return value < 0 ? 'Center Left' : 'Center Right'
    }
  },
  {
    key: 'authLib',
    label: 'Authoritarian ⟷ Libertarian',
    data: authLibArticles,
    spectrumLabels: { left: 'Authoritarian', center: 'Neutral', right: 'Libertarian' },
    ideologyLabels: value => {
      if (value === 0) return 'Neutral'
      if (value <= -4) return 'Strongly Authoritarian'
      if (value <= -2) return 'Moderately Authoritarian'
      if (value >= 4) return 'Strongly Libertarian'
      if (value >= 2) return 'Moderately Libertarian'
      return value < 0 ? 'Slightly Authoritarian' : 'Slightly Libertarian'
    }
  }
]

function factStates(paragraphs) {
  const passages = paragraphs.flat()
  const has = (kind, id) => passages.some(passage => passage[kind]?.includes(id))
  return Object.fromEntries(FACTS.map(({ id }) => [id, has('facts', id) ? 'told' : has('vague', id) ? 'vague' : 'left out']))
}

function Passage({ passage: { text, facts = [], vague = [] }, selected }) {
  if (facts.includes(selected)) return <mark>{text}</mark>
  return vague.includes(selected) ? <mark className="is-vague">{text}</mark> : text
}

function NarrativeShift() {
  const [articleSetKey, setArticleSetKey] = useState('leftRight')
  const [sliderValue, setSliderValue] = useState(0)
  const [selectedFact, setSelectedFact] = useState(null)

  const currentSet = ARTICLE_SETS.find(set => set.key === articleSetKey)
  const articles = currentSet.data
  const getCurrentText = () => articles.versions[sliderValue.toString()] || articles.versions['0']
  const getIdeologyLabel = () => currentSet.ideologyLabels(sliderValue)
  const getSpectrumLabels = () => currentSet.spectrumLabels
  const states = factStates(getCurrentText().paragraphs)
  const toldCount = Object.values(states).filter(state => state === 'told').length

  return (
    <div className="main-container narrative-shift">
      <div className="demo-header">
        <h1 className="demo-title">Narrative Shift</h1>
        <p className="demo-description">
          Explore how the same facts can be shaped into different narratives.
          The policy package here is imaginary, but no version says anything false about it.
        </p>
      </div>

      <div className="ideology-container">
        {/* Article Set Dropdown */}
        <div className="article-set">
          <label htmlFor="article-set-select">Article Set:</label>
          <select
            id="article-set-select"
            value={articleSetKey}
            onChange={e => setArticleSetKey(e.target.value)}
            className="spectrum-select"
          >
            {ARTICLE_SETS.map(set => (
              <option key={set.key} value={set.key}>{set.label}</option>
            ))}
          </select>
        </div>

        <div className="slider-container">
          <div className="slider-labels">
            <span>{getSpectrumLabels().left}</span>
            <span>{getSpectrumLabels().center}</span>
            <span>{getSpectrumLabels().right}</span>
          </div>
          <input
            type="range"
            min={-5}
            max={5}
            step={1}
            value={sliderValue}
            onChange={e => setSliderValue(parseInt(e.target.value))}
          />
          <div className="position-label">
            Current Position: {getIdeologyLabel()} ({sliderValue})
          </div>
          <p className="fact-count" role="status">
            This version tells you <strong>{toldCount}</strong> of the {FACTS.length} facts.
          </p>
        </div>

        <div className="article-and-facts">
          <div className="article-container">
            <h2 className="article-title">{getCurrentText().title}</h2>
            <h3 className="article-subtitle">{getCurrentText().subtitle}</h3>
            <hr /><br />
            {getCurrentText().paragraphs.map((passages, index) => (
              <p key={index} className="article-text">
                {passages.map((passage, i) => (
                  <Fragment key={i}>{i > 0 && ' '}<Passage passage={passage} selected={selectedFact} /></Fragment>
                ))}
              </p>
            ))}
          </div>
          <FactSheet states={states} selected={selectedFact} onSelect={setSelectedFact} />
        </div>
      </div>
    </div>
  )
}

export default NarrativeShift