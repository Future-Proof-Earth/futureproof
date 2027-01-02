import { useId } from 'react'
import { yesNo } from '../utils/yesNo'

function KeennessSlider({ ratio, keenerSide, onChange }) {
  const id = useId()
  const sentence = ratio === 1
    ? 'Both sides are equally likely to vote'
    : `People who want ${yesNo(keenerSide).toLowerCase()} are ${ratio} times as likely to vote`

  return (
    <div className="keenness">
      <label htmlFor={id}>Is one side keener to vote?</label>
      <p>{sentence}</p>
      <input
        id={id} type="range" min="1" max="2" step="0.05" value={ratio} aria-valuetext={sentence}
        onChange={event => onChange(Number(event.target.value))}
      />
      <div className="keenness-ends" aria-hidden="true"><span>Equally keen</span><span>Twice as keen</span></div>
    </div>
  )
}

export default KeennessSlider
