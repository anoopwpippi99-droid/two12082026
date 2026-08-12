import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

interface BookmarkButtonProps {
  examId: number;
  initialBookmarked?: boolean;
  onToggle?: (isBookmarked: boolean) => void;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export const BookmarkButton: React.FC<BookmarkButtonProps> = ({
  examId,
  initialBookmarked = false,
  onToggle,
  size = 'md',
  showLabel = false,
}) => {
  const [isBookmarked, setIsBookmarked] = useState(initialBookmarked);
  const [loading, setLoading] = useState(false);
  const { isAuthenticated, refreshUser } = useAuth();
  const navigate = useNavigate();

  const handleToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      navigate('/login?redirect=bookmarks');
      return;
    }

    setLoading(true);
    // Optimistic toggle
    const nextState = !isBookmarked;
    setIsBookmarked(nextState);

    try {
      const res = await api.post(`/bookmarks/exam/${examId}`);
      setIsBookmarked(res.data.data.is_bookmarked);
      if (onToggle) {
        onToggle(res.data.data.is_bookmarked);
      }
      refreshUser();
    } catch (err) {
      // Revert on error
      setIsBookmarked(!nextState);
    } finally {
      setLoading(false);
    }
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  return (
    <button
      onClick={handleToggle}
      disabled={loading}
      title={isBookmarked ? 'Remove from Saved' : 'Save Exam to Watchlist'}
      className={`inline-flex items-center gap-1.5 p-2 rounded-xl transition-all duration-200 ${
        isBookmarked
          ? 'bg-rose-50 text-rose-600 hover:bg-rose-100 hover:scale-105 shadow-sm'
          : 'bg-slate-100/80 text-slate-400 hover:text-rose-500 hover:bg-rose-50'
      }`}
    >
      <Heart
        className={`${iconSizes[size]} transition-all duration-300 ${
          isBookmarked ? 'fill-rose-500 text-rose-500 scale-110' : 'hover:scale-110'
        }`}
      />
      {showLabel && (
        <span className="text-xs font-semibold">
          {isBookmarked ? 'Saved' : 'Save Exam'}
        </span>
      )}
    </button>
  );
};
