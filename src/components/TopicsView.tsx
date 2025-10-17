import { useState, useEffect } from 'react';
import { Course, Topic, UserProgress, supabase } from '../lib/supabase';
import { TopicCard } from './TopicCard';
import { ArrowLeft, Search } from 'lucide-react';

interface TopicsViewProps {
  course: Course;
  userId: string | null;
  onSelectTopic: (topic: Topic) => void;
  onBack: () => void;
}

export function TopicsView({ course, userId, onSelectTopic, onBack }: TopicsViewProps) {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [progress, setProgress] = useState<Record<string, UserProgress>>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadTopics();
    if (userId) {
      loadProgress();
    }
  }, [course.id, userId]);

  const loadTopics = async () => {
    setIsLoading(true);
    const { data } = await supabase
      .from('topics')
      .select('*')
      .eq('course_id', course.id)
      .order('order_index');

    if (data) {
      setTopics(data);
    }
    setIsLoading(false);
  };

  const loadProgress = async () => {
    if (!userId) return;

    const { data } = await supabase
      .from('user_progress')
      .select('*')
      .eq('user_id', userId);

    if (data) {
      const progressMap = data.reduce((acc, item) => {
        acc[item.topic_id] = item;
        return acc;
      }, {} as Record<string, UserProgress>);
      setProgress(progressMap);
    }
  };

  const filteredTopics = topics.filter(topic =>
    topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    topic.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = {
    total: topics.length,
    completed: Object.values(progress).filter(p => p.status === 'completed').length,
    inProgress: Object.values(progress).filter(p => p.status === 'in_progress').length
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back to Courses</span>
        </button>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {course.title}
          </h1>
          <p className="text-gray-600 mb-6">
            {course.description}
          </p>

          {userId && stats.total > 0 && (
            <div className="flex gap-6 pt-4 border-t border-gray-100">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
                <div className="text-sm text-gray-600">Topics</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{stats.completed}</div>
                <div className="text-sm text-gray-600">Completed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{stats.inProgress}</div>
                <div className="text-sm text-gray-600">In Progress</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">
                  {stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}%
                </div>
                <div className="text-sm text-gray-600">Complete</div>
              </div>
            </div>
          )}
        </div>

        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
            />
          </div>
        </div>

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-lg border-2 border-gray-200 p-4 animate-pulse">
                <div className="h-5 bg-gray-200 rounded mb-2 w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-full"></div>
              </div>
            ))}
          </div>
        ) : filteredTopics.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl shadow-sm">
            <p className="text-gray-600">No topics found matching your search.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredTopics.map((topic) => (
              <TopicCard
                key={topic.id}
                topic={topic}
                progress={progress[topic.id]}
                onClick={() => onSelectTopic(topic)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
