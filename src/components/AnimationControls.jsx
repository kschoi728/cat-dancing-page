import styles from './AnimationControls.module.css'

const DANCE_STYLES = [
  { id: 'bounce', label: '바운스 💃' },
  { id: 'spin', label: '스핀 🌀' },
  { id: 'wave', label: '웨이브 🌊' },
  { id: 'shake', label: '쉐이크 🎵' },
]

export default function AnimationControls({ isPlaying, toggle, danceStyle, changeDanceStyle }) {
  return (
    <div className={styles.controls}>
      <button
        className={`${styles.playBtn} ${isPlaying ? styles.playing : styles.paused}`}
        onClick={toggle}
        aria-label={isPlaying ? '애니메이션 정지' : '애니메이션 시작'}
      >
        {isPlaying ? '⏸ 정지' : '▶ 시작'}
      </button>

      <div className={styles.danceStyleGroup} role="group" aria-label="댄스 스타일 선택">
        {DANCE_STYLES.map(({ id, label }) => (
          <button
            key={id}
            className={`${styles.styleBtn} ${danceStyle === id ? styles.active : ''}`}
            onClick={() => changeDanceStyle(id)}
            disabled={!isPlaying}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}
