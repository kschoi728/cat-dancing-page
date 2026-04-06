import Layout from './components/Layout'
import DancingCat from './components/DancingCat'
import AnimationControls from './components/AnimationControls'
import { useAnimation } from './hooks/useAnimation'

export default function App() {
  const { isPlaying, toggle, danceStyle, changeDanceStyle } = useAnimation()

  return (
    <Layout>
      <DancingCat isPlaying={isPlaying} danceStyle={danceStyle} />
      <AnimationControls
        isPlaying={isPlaying}
        toggle={toggle}
        danceStyle={danceStyle}
        changeDanceStyle={changeDanceStyle}
      />
    </Layout>
  )
}
