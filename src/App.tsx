import { useEffect, useLayoutEffect } from 'react'
import { Route, Switch, useLocation } from 'wouter'
import { EditorScreen } from './ui/editor/EditorScreen'
import { HomeScreen } from './ui/home/HomeScreen'
import { NoticeBar } from './ui/NoticeBar'
import { TemplateBrowserScreen } from './ui/templates/TemplateBrowserScreen'

function preventFileNavigation(e: DragEvent) {
  if (e.dataTransfer?.types.includes('Files')) e.preventDefault()
}

export default function App() {
  const [location] = useLocation()
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [location])
  useEffect(() => {
    window.addEventListener('dragover', preventFileNavigation)
    window.addEventListener('drop', preventFileNavigation)
    return () => {
      window.removeEventListener('dragover', preventFileNavigation)
      window.removeEventListener('drop', preventFileNavigation)
    }
  }, [])
  return (
    <>
      <NoticeBar />
      <Switch>
        <Route path="/p/:id">{(params) => <EditorScreen key={params.id} id={params.id} />}</Route>
        <Route path="/templates">
          <TemplateBrowserScreen />
        </Route>
        <Route>
          <HomeScreen />
        </Route>
      </Switch>
    </>
  )
}
