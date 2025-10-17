import { Topic, UserProgress } from '../lib/supabase';
import { CheckCircle2, Circle, Clock, BookMarked } from 'lucide-react';

interface TopicCardProps {
  topic: Topic;
  progress?: UserProgress;
  onClick: () => void;
}

export function TopicCard({ topic, progress, onClick }: TopicCardProps) {
  const statusConfig = {
    completed: {
      icon: CheckCircle2,
      color: 'text-green-600',
      bgColor: 'bg-green-50 border-green-200',
      label: 'Completed'
    },
    in_progress: {
      icon: Clock,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 border-blue-200',
      label: 'In Progress'
    },
    review: {
      icon: BookMarked,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 border-orange-200',
      label: 'Review'
    },
    not_started: {
      icon: Circle,
      color: 'text-gray-400',
      bgColor: 'bg-white border-gray-200',
      label: 'Not Started'
    }
  };

  const status = progress?.status || 'not_started';
  const config = statusConfig[status];
  const StatusIcon = config.icon;

  return (
    <button
      onClick={onClick}
      className={`w-full rounded-lg border-2 transition-all duration-200 p-4 text-left hover:shadow-md ${config.bgColor} hover:scale-[1.02]`}
    >
      <div className="flex items-start gap-3">
        <StatusIcon className={`w-5 h-5 mt-0.5 flex-shrink-0 ${config.color}`} />
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-gray-900 mb-1">
            {topic.title}
          </h4>
          <p className="text-sm text-gray-600 line-clamp-2">
            {topic.description}
          </p>
        </div>
      </div>
    </button>
  );
}
