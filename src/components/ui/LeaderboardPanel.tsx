import { useState } from 'react';
import { Trophy, X, RefreshCw, TrendingUp, TrendingDown, Minus, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLeaderboards } from '../../hooks/useLeaderboards';
import { LEADERBOARD_CATEGORIES, TIME_RANGES, RANK_COLORS, type LeaderboardCategory, type TimeRange } from '../../constants/leaderboards';

interface LeaderboardPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LeaderboardPanel({ isOpen, onClose }: LeaderboardPanelProps) {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [view, setView] = useState<'top' | 'nearby'>('top');

  const {
    currentCategory,
    currentTimeRange,
    entries,
    isLoading,
    userRank,
    userScore,
    categoryConfig,
    userEntry,
    topPlayers,
    nearbyPlayers,
    setCategory,
    setTimeRange,
    refresh,
    formatScoreValue,
  } = useLeaderboards();

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refresh();
    setTimeout(() => setIsRefreshing(false), 500);
  };

  const getRankBadge = (rank: number) => {
    if (rank in RANK_COLORS) {
      const colors = RANK_COLORS[rank as keyof typeof RANK_COLORS];
      return (
        <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-gradient-to-br ${colors.bg} ${colors.border} border-2 flex items-center justify-center shadow-lg`}>
          <span className="text-sm font-bold">{colors.icon}</span>
        </div>
      );
    }
    return (
      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
        <span className="text-xs font-bold text-primary/60">#{rank}</span>
      </div>
    );
  };

  const getRankChangeIndicator = (change?: 'up' | 'down' | 'same' | 'new') => {
    if (!change || change === 'same') return null;

    const iconClass = change === 'up' ? 'text-green-500' : change === 'down' ? 'text-red-500' : 'text-primary/40';

    return (
      <span className={`text-[10px] font-medium ${iconClass}`}>
        {change === 'new' ? 'NEW' : change === 'up' ? '↑' : '↓'}
      </span>
    );
  };

  if (!isOpen) return null;

  const displayEntries = view === 'top' ? topPlayers : nearbyPlayers;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 20 }}
      transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
      className="absolute top-1/2 right-4 sm:right-6 lg:right-20 -translate-y-1/2 w-80 sm:w-96 bg-[#F8F6F1]/95 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden z-30 border border-white/50 max-h-[85vh] overflow-hidden flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 sm:px-5 py-3 sm:py-4 bg-gradient-to-r from-[#2D5A3D] to-[#2D5A3D]/90 text-white shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <Trophy size={18} className="text-white" />
          </div>
          <div>
            <h3 className="font-display font-bold text-sm sm:text-base">Leaderboards</h3>
            <p className="text-[10px] sm:text-xs text-white/70">Compete with designers</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleRefresh}
            disabled={isLoading || isRefreshing}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors disabled:opacity-50"
            aria-label="Refresh leaderboards"
          >
            <RefreshCw size={16} className={isRefreshing ? 'animate-spin' : ''} />
          </button>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            aria-label="Close leaderboards"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* User Stats Banner */}
      {userEntry && (
        <div className="px-4 sm:px-5 py-3 bg-gradient-to-r from-[#C67B4E]/10 to-[#2D5A3D]/10 border-b border-white/30 shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-2xl">{userEntry.avatar}</div>
              <div>
                <p className="text-xs text-primary/60 uppercase tracking-wider font-medium">Your Rank</p>
                <p className="text-lg sm:text-xl font-display font-bold text-[#2D5A3D]">
                  #{userRank}
                  {userRank <= 10 && <Sparkles size={14} className="inline ml-1 text-[#C67B4E]" />}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-primary/60 uppercase tracking-wider font-medium">Score</p>
              <p className="text-base sm:text-lg font-bold text-[#C67B4E]">{formatScoreValue(userScore)}</p>
            </div>
          </div>
        </div>
      )}

      {/* Category Tabs */}
      <div className="flex items-center gap-1 px-2 sm:px-3 py-2 bg-[#EDE8E0]/50 border-b border-white/30 overflow-x-auto shrink-0">
        {(Object.keys(LEADERBOARD_CATEGORIES) as LeaderboardCategory[]).map((cat) => {
          const config = LEADERBOARD_CATEGORIES[cat];
          const isActive = currentCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`
                flex items-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-lg text-[10px] sm:text-xs font-medium uppercase tracking-wide transition-all whitespace-nowrap
                ${isActive
                  ? 'bg-[#2D5A3D] text-white shadow-md'
                  : 'text-primary/60 hover:bg-white/50'
                }
              `}
            >
              <span>{config.icon}</span>
              <span className="hidden sm:inline">{config.name.split(' ')[0]}</span>
              <span className="sm:hidden">{config.icon}</span>
            </button>
          );
        })}
      </div>

      {/* Time Range Filter */}
      <div className="flex items-center gap-1 px-4 sm:px-5 py-2 bg-white/30 border-b border-white/20 shrink-0">
        {categoryConfig.timeRangeSupport.map((range) => {
          const config = TIME_RANGES[range];
          const isActive = currentTimeRange === range;
          return (
            <button
              key={range}
              onClick={() => setTimeRange(range as TimeRange)}
              className={`
                px-3 py-1 rounded-md text-[10px] font-medium transition-all
                ${isActive
                  ? 'bg-[#C67B4E]/20 text-[#C67B4E] border border-[#C67B4E]/30'
                  : 'text-primary/50 hover:bg-white/50'
                }
              `}
            >
              {config.label}
            </button>
          );
        })}
      </div>

      {/* View Toggle */}
      <div className="flex items-center justify-between px-4 sm:px-5 py-2 bg-[#2D5A3D]/5 border-b border-white/20 shrink-0">
        <p className="text-[10px] sm:text-xs text-primary/60 font-medium">
          {categoryConfig.description}
        </p>
        <div className="flex items-center gap-1 bg-white/50 rounded-lg p-0.5">
          <button
            onClick={() => setView('top')}
            className={`
              px-2 py-1 rounded-md text-[10px] font-medium transition-all
              ${view === 'top' ? 'bg-white shadow-sm text-primary' : 'text-primary/50'}
            `}
          >
            Top 10
          </button>
          <button
            onClick={() => setView('nearby')}
            className={`
              px-2 py-1 rounded-md text-[10px] font-medium transition-all
              ${view === 'nearby' ? 'bg-white shadow-sm text-primary' : 'text-primary/50'}
            `}
          >
            Nearby
          </button>
        </div>
      </div>

      {/* Leaderboard Entries */}
      <div className="flex-1 overflow-y-auto px-3 sm:px-4 py-3">
        {isLoading && entries.length === 0 ? (
          <div className="flex items-center justify-center py-12">
            <div className="flex flex-col items-center gap-3">
              <RefreshCw size={24} className="text-primary/30 animate-spin" />
              <p className="text-xs text-primary/40">Loading rankings...</p>
            </div>
          </div>
        ) : displayEntries.length === 0 ? (
          <div className="flex items-center justify-center py-12">
            <p className="text-xs text-primary/40">No rankings yet</p>
          </div>
        ) : (
          <div className="space-y-1.5 sm:space-y-2">
            <AnimatePresence mode="popLayout">
              {displayEntries.map((entry, index) => (
                <motion.div
                  key={`${entry.userId}-${currentCategory}-${currentTimeRange}`}
                  layout
                  initial={{ opacity: 0, x: entry.isCurrentUser ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2, delay: index * 0.03 }}
                  className={`
                    relative flex items-center gap-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl border-2 transition-all
                    ${entry.isCurrentUser
                      ? 'bg-gradient-to-r from-[#C67B4E]/10 to-[#2D5A3D]/10 border-[#C67B4E]/30 shadow-md'
                      : 'bg-white/40 border-white/30 hover:bg-white/60'
                    }
                  `}
                >
                  {/* Rank */}
                  <div className="shrink-0">
                    {getRankBadge(entry.rank)}
                  </div>

                  {/* Avatar & Name */}
                  <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                    <div className={`
                      w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-lg sm:text-xl shrink-0
                      ${entry.isCurrentUser ? 'bg-[#C67B4E]/20 ring-2 ring-[#C67B4E]/30' : 'bg-primary/10'}
                    `}>
                      {entry.avatar}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className={`
                          font-semibold text-sm sm:text-base truncate
                          ${entry.isCurrentUser ? 'text-[#2D5A3D]' : 'text-primary'}
                        `}>
                          {entry.userName}
                        </p>
                        {getRankChangeIndicator(entry.change)}
                      </div>
                      <p className="text-[10px] sm:text-[11px] text-primary/50">
                        {categoryConfig.unit}
                      </p>
                    </div>
                  </div>

                  {/* Score */}
                  <div className="text-right shrink-0">
                    <p className={`
                      font-bold text-sm sm:text-base font-mono
                      ${entry.isCurrentUser ? 'text-[#C67B4E]' : 'text-primary'}
                    `}>
                      {formatScoreValue(entry.score)}
                    </p>
                    {entry.secondaryScore !== undefined && entry.isCurrentUser && (
                      <p className="text-[9px] text-primary/40">
                        {entry.secondaryScore} XP
                      </p>
                    )}
                  </div>

                  {/* Rank change icon */}
                  <div className="shrink-0">
                    {entry.change === 'up' && (
                      <TrendingUp size={14} className="text-green-500" />
                    )}
                    {entry.change === 'down' && (
                      <TrendingDown size={14} className="text-red-500" />
                    )}
                    {entry.change === 'same' && (
                      <Minus size={14} className="text-primary/30" />
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-4 sm:px-5 py-2 sm:py-3 bg-[#2D5A3D]/5 border-t border-white/20 text-center shrink-0">
        <p className="text-[10px] text-primary/40">
          Rankings update every 5 minutes • Complete designs to climb the ranks
        </p>
      </div>
    </motion.div>
  );
}
