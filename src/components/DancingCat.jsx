import catSvg from '../assets/images/cat.svg'
import styles from './DancingCat.module.css'

export default function DancingCat({ isPlaying, danceStyle }) {
  const animationClass = isPlaying ? styles[danceStyle] : ''

  return (
    <div className={styles.stage}>
      <div className={`${styles.catWrapper} ${animationClass}`}>
        <img src={catSvg} alt="Dancing Cat" className={styles.cat} />
      </div>
      <div className={styles.shadow} style={{ animationPlayState: isPlaying ? 'running' : 'paused' }} />
      <div className={styles.musicNotes} aria-hidden="true">
        {isPlaying && (
          <>
            <span className={`${styles.note} ${styles.note1}`}>♪</span>
            <span className={`${styles.note} ${styles.note2}`}>♫</span>
            <span className={`${styles.note} ${styles.note3}`}>♩</span>
            <span className={`${styles.note} ${styles.note4}`}>♬</span>
          </>
        )}
      </div>
    </div>
  )
}
