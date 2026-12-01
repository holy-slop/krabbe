import { StarIcon } from 'lucide-react'

import { makeClass } from '/src/utils'
import { MAXSCORE } from '/src/utils/star'

import styles from './ScoreSelector.module.scss'

interface ScoreSelectorProps {
  value: number
  /** Only times with at least this score are shown, if set */
  minScore?: number
  onChange: (value: number) => void
}

const ScoreSelector = ({ value, minScore, onChange }: ScoreSelectorProps) => {
  const scores = [...Array(MAXSCORE + 1).keys()]

  return <div className={styles.grid}>
    {scores.map(score =>
      <button
        type="button"
        className={makeClass(
          styles.score,
          score === value && styles.selected,
          minScore !== undefined && score < minScore && styles.filteredOut,
        )}
        key={score.toString()}
        onClick={() => onChange(score)}
        aria-pressed={score === value}
      >
        <span className={styles.text}>{score}</span>
        {score > 0 && <StarIcon className={styles.star} strokeWidth={1.2}/>}
      </button>
    )}
  </div>
}

export default ScoreSelector
