
import React, { useState } from 'react';
import TopicSelection from './components/TopicSelection';
import Quiz from './components/Quiz';
import { BrainIcon } from './components/icons';

interface AppState {
  view: 'topics' | 'quiz';
  topicKey: string | null;
  topicName: string | null;
}

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>({
    view: 'topics',
    topicKey: null,
    topicName: null,
  });

  const handleSelectTopic = (topicKey: string, topicName: string) => {
    setAppState({ view: 'quiz', topicKey, topicName });
  };

  const handleBackToTopics = () => {
    setAppState({ view: 'topics', topicKey: null, topicName: null });
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900">
      <header className="bg-white dark:bg-slate-800 shadow-md">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex items-center gap-4">
          <BrainIcon className="h-10 w-10 text-indigo-600 dark:text-indigo-400" />
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Masvomhu paChipotera
          </h1>
        </div>
      </header>
      <main>
        {appState.view === 'topics' ? (
          <TopicSelection onSelectTopic={handleSelectTopic} />
        ) : (
          <Quiz
            topicKey={appState.topicKey!}
            topicName={appState.topicName!}
            onBack={handleBackToTopics}
          />
        )}
      </main>
      <footer className="text-center py-6 text-sm text-slate-500 dark:text-slate-400">
        <p>&copy; {new Date().getFullYear()} Masvomhu paChipotera. Yakagadzirwa nerubatsiro rweAI.</p>
      </footer>
    </div>
  );
};

export default App;
