
import React from 'react';
import { MATH_TOPICS } from '../constants';

interface TopicSelectionProps {
  onSelectTopic: (topicKey: string, topicName: string) => void;
}

const TopicCard: React.FC<{ topic: typeof MATH_TOPICS[0]; onClick: () => void }> = ({ topic, onClick }) => (
  <button
    onClick={onClick}
    className="bg-white dark:bg-slate-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 text-left w-full focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
  >
    <h3 className="text-xl font-bold text-indigo-600 dark:text-indigo-400">{topic.name}</h3>
    <p className="mt-2 text-slate-600 dark:text-slate-400">{topic.description}</p>
  </button>
);


const TopicSelection: React.FC<TopicSelectionProps> = ({ onSelectTopic }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
          Sarudza Musoro Wechidzidzo
        </h2>
        <p className="mt-4 text-lg text-slate-500 dark:text-slate-400">
          Tanga kudzidzira nekusarudza musoro waunoda kuongorora.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MATH_TOPICS.map((topic) => (
          <TopicCard key={topic.key} topic={topic} onClick={() => onSelectTopic(topic.key, topic.name)} />
        ))}
      </div>
    </div>
  );
};

export default TopicSelection;
