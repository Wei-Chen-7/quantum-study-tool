import { lazy, Suspense } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import Layout from './components/Layout';
import TopicList from './components/TopicList';

// The topic page pulls in MathJax and the Markdown renderer, by far the largest
// part of the app, so it is a separate download that the home page never waits
// for. It is fetched in the background once the page has loaded, so opening a
// topic is still quick; if that fails, opening the topic simply tries again.
const loadTopicPage = () => import('./components/TopicPage');
const TopicPage = lazy(loadTopicPage);
window.addEventListener('load', () => void loadTopicPage().catch(() => {}));

// HashRouter (URLs like #/topic/...) is used so the app works when opened from a
// plain file or hosted on GitHub Pages without any server-side routing config.
export default function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<TopicList />} />
          <Route
            path="/topic/:id"
            element={
              <ErrorBoundary>
                <Suspense fallback={<p>Loading…</p>}>
                  <TopicPage />
                </Suspense>
              </ErrorBoundary>
            }
          />
        </Routes>
      </Layout>
    </HashRouter>
  );
}
