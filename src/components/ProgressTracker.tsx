import { useState, useEffect } from 'react';
import { Topic, UserProgress, supabase } from '../lib/supabase';
import { CheckCircle2, Circle, BookMarked, X } from 'lucide-react';

interface ProgressTrackerProps {
  topic: Topic;
  userId: string;
  onClose: () => void;
}

export function ProgressTracker({ topic, userId, onClose }: ProgressTrackerProps) {
  const [status, setStatus] = useState<'not_started' | 'in_progress' | 'completed' | 'review'>('not_started');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadProgress();
  }, [topic.id]);

  const loadProgress = async () => {
    const { data } = await supabase
      .from('user_progress')
      .select('*')
      .eq('user_id', userId)
      .eq('topic_id', topic.id)
      .maybeSingle();

    if (data) {
      setStatus(data.status);
    }
  };

  const updateProgress = async (newStatus: typeof status) => {
    setIsLoading(true);
    await supabase.from('user_progress').upsert({
      user_id: userId,
      topic_id: topic.id,
      status: newStatus,
      last_accessed: new Date().toISOString()
    });
    setStatus(newStatus);
    setIsLoading(false);
  };

  const statusOptions = [
    {
      value: 'not_started' as const,
      label: 'Not Started',
      icon: Circle,
      color: 'text-gray-600',
      bgColor: 'bg-gray-100 hover:bg-gray-200'
    },
    {
      value: 'in_progress' as const,
      label: 'In Progress',
      icon: Circle,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100 hover:bg-blue-200'
    },
    {
      value: 'completed' as const,
      label: 'Completed',
      icon: CheckCircle2,
      color: 'text-green-600',
      bgColor: 'bg-green-100 hover:bg-green-200'
    },
    {
      value: 'review' as const,
      label: 'Mark for Review',
      icon: BookMarked,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100 hover:bg-orange-200'
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900">Update Progress</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <p className="text-sm text-gray-600 mb-6">
          Track your learning progress for <span className="font-semibold">{topic.title}</span>
        </p>

        <div className="space-y-3">
          {statusOptions.map((option) => {
            const Icon = option.icon;
            const isSelected = status === option.value;

            return (
              <button
                key={option.value}
                onClick={() => updateProgress(option.value)}
                disabled={isLoading}
                className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
                  isSelected
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                } ${option.bgColor} disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                <Icon className={`w-5 h-5 ${option.color}`} />
                <span className="font-medium text-gray-900">{option.label}</span>
                {isSelected && (
                  <CheckCircle2 className="w-5 h-5 text-blue-600 ml-auto" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
