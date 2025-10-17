import { useState, useEffect } from 'react';
import { supabase, Course, Topic } from './lib/supabase';
import { CoursesView } from './components/CoursesView';
import { TopicsView } from './components/TopicsView';
import { ChatInterface } from './components/ChatInterface';

type View = 'courses' | 'topics' | 'chat';

function App() {
  console.log('App component rendered');
  const [view, setView] = useState<View>('courses');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data } = await supabase.auth.getSession();
    if (data.session) {
      setUserId(data.session.user.id);
    }
  };

  const handleSelectCourse = (course: Course) => {
    setSelectedCourse(course);
    setView('topics');
  };

  const handleSelectTopic = (topic: Topic) => {
    setSelectedTopic(topic);
    setView('chat');
  };

  const handleBackFromTopics = () => {
    setSelectedCourse(null);
    setView('courses');
  };

  const handleBackFromChat = () => {
    setSelectedTopic(null);
    setView('topics');
  };

  console.log('Current view:', view, 'selectedTopic:', selectedTopic);
  return (
    <>
      {view === 'courses' && (
        <CoursesView onSelectCourse={handleSelectCourse} />
      )}
      {view === 'topics' && selectedCourse && (
        <TopicsView
          course={selectedCourse}
          userId={userId}
          onSelectTopic={handleSelectTopic}
          onBack={handleBackFromTopics}
        />
      )}
      {view === 'chat' && selectedTopic && (
        <ChatInterface
          topic={selectedTopic}
          userId={userId}
          onBack={handleBackFromChat}
        />
      )}
    </>
  );
}

export default App;
