import { useState } from 'react';
import { Trophy, X, RefreshCw, TrendingUp, TrendingDown, Minus, Sparkles, Zap, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLeaderboards } from '../../hooks/useLeaderboards';
import { LEADERBOARD_CATEGORIES, TIME_RANGES, RANK_COLORS, type LeaderboardCategory, type TimeRange } from '../../constants/leaderboards';

interface LeaderboardPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

// Rank badge component with visual tiers
const RankBadge = ({ rank }: { rank: number }) => {
  if (rank in RANK_COLORS) {
    const colors = RANK_COLORS[rank as keyof typeof RANK_COLORS];
    return (
      <div className={`relative`}>
        <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br ${colors.bg} ${colors.border} border-2 flex items-center justify-center shadow-lg`}>
          <span className="text-sm font-bold text-white">{colors.icon}</span>
        </div>
        {/* Glow effect */}
        <div className={`absolute inset-0 rounded-xl blur-md opacity-50 -z-10 ${colors.bg.replace('bg-', 'bg-')}/50`} />
      </div>
    );
  }
  return (
    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
      <span className="text-xs font-bold text-primary/60">#{rank}</span>
    </div>
  );
};

// Animated rank change indicator
const RankChangeIndicator = ({ change }: { change?: 'up' | 'down' | 'same' | 'new' }) => {
  if (!change || change === 'same') return null;

  const config = {
    up: { icon: <TrendingUp size={12} />, color: 'text-green-500', label: 'Rising!' },
    down: { icon: <TrendingDown size={12} />, color: 'text-red-500', label: 'Falling' },
    new: { icon: <Sparkles size={12} />, color: 'text-purple-500', label: 'New!' },
  }[change];

  return (
    <span className={`text-[10px] font-medium ${config.color} flex items-center gap-0.5`}>
      {config.icon}
      {config.label}
    </span>
  );
};

// Leaderboard entry row
const LeaderboardEntry = ({ entry, index, categoryConfig }: {
  entry: {
    rank: number;
    userName: string;
    score: number;
    avatar?: string;
    isCurrentUser: boolean;
    change?: 'up' | 'down' | 'same' | 'new';
    secondaryScore?: number;
  };
  index: number;
  categoryConfig: { unit: string; description: string; timeRangeSupport: TimeRange[] };
}) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: entry.isCurrentUser ? 20 : -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
      className={`
        relative flex items-center gap-3 px-4 py-3 sm:py-3.5 rounded-2xl border-2 transition-all duration-200
        ${entry.isCurrentUser
          ? 'bg-gradient-to-r from-accent/10 to-primary/10 border-accent/40 shadow-lg'
          : 'bg-white/60 border-white/30 hover:bg-white/80 hover:shadow-md'
        }
      `}
    >
      {/* Rank */}
      <div className="shrink-0">
        <RankBadge rank={entry.rank} />
      </div>

      {/* Avatar & Name */}
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
        <div className={`
          w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-xl sm:text-2xl shrink-0 relative
          ${entry.isCurrentUser ? 'ring-2 ring-accent/40' : ''}
        `}>
          {entry.avatar || '👤'}
          {/* Rank 1-3 special effects */}
          {entry.rank <= 3 && (
            <motion.div
              className="absolute inset-0 rounded-full"
              animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{
                background: entry.rank === 1 ? 'conic-gradient(from 0deg, #FFD700, #FFA500, #FFD700)' :
                         entry.rank === 2 ? 'conic-gradient(from 0deg, #C0C0C0, #808080, #C0C0C0)' :
                                        'conic-gradient(from 0deg, #CD7F32, #8B4513, #CD7F32)',
              }}
            />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <p className={`
              font-semibold text-sm sm:text-base truncate
              ${entry.isCurrentUser ? 'text-primary' : 'text-text-muted'}
            `}>
              {entry.userName}
            </p>
            {entry.change && entry.change !== 'same' && (
              <RankChangeIndicator change={entry.change} />
            )}
          </div>
          <p className="text-[10px] sm:text-[11px] text-text-muted/50">
            {categoryConfig.unit}
          </p>
        </div>
      </div>

      {/* Score */}
      <div className="text-right shrink-0">
        <p className={`
          font-bold text-base sm:text-lg font-mono
          ${entry.isCurrentUser ? 'text-accent' : 'text-text-muted'}
        `}>
          {entry.score.toLocaleString()}
        </p>
        {entry.secondaryScore !== undefined && entry.isCurrentUser && (
          <p className="text-[9px] text-text-muted/40">+{entry.secondaryScore} XP</p>
        )}
      </div>

      {/* Rank change icon (desktop) */}
      <div className="hidden sm:block shrink-0">
        {entry.change === 'up' && <TrendingUp size={16} className="text-green-500" />}
        {entry.change === 'down' && <TrendingDown size={16} className="text-red-500" />}
        {entry.change === 'same' && <Minus size={16} className="text-text-muted/30" />}
      </div>
    </motion.div>
  );
};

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

  if (!isOpen) return null;

  const displayEntries = view === 'top' ? topPlayers : nearbyPlayers;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, x: 50 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.95, x: 50 }}
      transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
      className="absolute top-1/2 right-4 sm:right-6 lg:right-20 -translate-y-1/2 w-80 sm:w-96 bg-surface/95 backdrop-blur-md rounded-[2rem] shadow-2xl overflow-hidden z-30 max-h-[90vh] flex flex-col border border-white/50"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 sm:px-5 py-4 bg-gradient-to-r from-primary to-primary/90 text-white shrink-0 relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '16px 16px',
          }} />
        </div>

        <div className="relative flex items-center gap-3">
          <div className="relative">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <Trophy size={22} className="text-white" />
            </div>
            {/* Trophy shine effect */}
            <motion.div
              className="absolute inset-0 rounded-xl bg-white/30"
              animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
          <div>
            <h3 className="font-display font-bold text-base sm:text-lg">Leaderboards</h3>
            <p className="text-[10px] sm:text-xs text-white/70">See how you rank worldwide</p>
          </div>
        </div>

        <div className="relative flex items-center gap-2">
          <button
            onClick={handleRefresh}
            disabled={isLoading || isRefreshing}
            className="p-2.5 hover:bg-white/20 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
            aria-label="Refresh leaderboards"
          >
            <RefreshCw size={16} className={isRefreshing ? 'animate-spin' : ''} />
          </button>
          <button
            onClick={onClose}
            className="p-2.5 hover:bg-white/20 rounded-xl transition-all active:scale-95"
            aria-label="Close leaderboards"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* User Stats Banner - Social proof */}
      {userEntry && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="px-4 sm:px-5 py-3 bg-gradient-to-r from-accent/10 to-primary/10 border-b border-white/30 shrink-0"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* User avatar with special effects for high ranks */}
              <div className="relative">
                <div className="text-3xl">{userEntry.avatar}</div>
                {userRank <= 3 && (
                  <motion.div
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center"
                    animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 1, repeat: Infinity, repeatDelay: 1 }}
                  >
                    {userRank === 1 ? '🥇' : userRank === 2 ? '🥈' : '🥉'}
                  </motion.div>
                )}
              </div>
              <div>
                <p className="text-[10px] text-text-muted/60 uppercase tracking-wider font-medium">Your Rank</p>
                <div className="flex items-center gap-2">
                  <span className="text-xl sm:text-2xl font-display font-bold text-primary">
                    #{userRank}
                  </span>
                  {userRank <= 10 && (
                    <span className="px-2 py-0.5 bg-accent/20 text-accent text-[9px] font-bold rounded-full flex items-center gap-1">
                      <Sparkles size={10} />
                      {userRank === 1 ? 'Champion!' : 'Top 10'}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-text-muted/60 uppercase tracking-wider font-medium">Score</p>
              <p className="text-lg sm:text-xl font-bold text-accent">{formatScoreValue(userScore)}</p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Category Tabs */}
      <div className="flex items-center gap-1 px-2 sm:px-3 py-2.5 bg-white/40 border-b border-white/30 overflow-x-auto shrink-0">
        {(Object.keys(LEADERBOARD_CATEGORIES) as LeaderboardCategory[]).map((cat) => {
          const config = LEADERBOARD_CATEGORIES[cat];
          const isActive = currentCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`
                flex items-center gap-1.5 px-3 py-2 rounded-xl text-[10px] sm:text-xs font-bold uppercase tracking-wide transition-all whitespace-nowrap
                ${isActive
                  ? 'bg-primary text-white shadow-md'
                  : 'text-text-muted hover:text-primary hover:bg-white/50'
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
      <div className="flex items-center gap-1.5 px-4 sm:px-5 py-2 bg-white/30 border-b border-white/20 shrink-0">
        {categoryConfig.timeRangeSupport.map((range) => {
          const config = TIME_RANGES[range];
          const isActive = currentTimeRange === range;
          return (
            <button
              key={range}
              onClick={() => setTimeRange(range as TimeRange)}
              className={`
                px-3 py-1.5 rounded-xl text-[10px] font-medium transition-all
                ${isActive
                  ? 'bg-accent/20 text-accent border border-accent/30'
                  : 'text-text-muted/60 hover:bg-white/50'
                }
              `}
            >
              {config.label}
            </button>
          );
        })}
      </div>

      {/* View Toggle */}
      <div className="flex items-center justify-between px-4 sm:px-5 py-3 bg-primary/5 border-b border-white/20 shrink-0">
        <p className="text-[10px] sm:text-xs text-text-muted/60 font-medium">
          {categoryConfig.description}
        </p>
        <div className="flex items-center gap-1 bg-white/50 rounded-xl p-1">
          <button
            onClick={() => setView('top')}
            className={`
              px-3 py-1.5 rounded-lg text-[10px] font-medium transition-all
              ${view === 'top' ? 'bg-white shadow-sm text-primary' : 'text-text-muted/60'}
            `}
          >
            Top 10
          </button>
          <button
            onClick={() => setView('nearby')}
            className={`
              px-3 py-1.5 rounded-lg text-[10px] font-medium transition-all
              ${view === 'nearby' ? 'bg-white shadow-sm text-primary' : 'text-text-muted/60'}
            `}
          >
            Nearby
          </button>
        </div>
      </div>

      {/* Leaderboard Entries */}
      <div className="flex-1 overflow-y-auto px-3 sm:px-4 py-4 custom-scrollbar">
        {isLoading && entries.length === 0 ? (
          <div className="flex items-center justify-center py-16">
            <div className="flex flex-col items-center gap-3">
              <RefreshCw size={28} className="text-primary/20 animate-spin" />
              <p className="text-sm text-text-muted/40">Loading rankings...</p>
            </div>
          </div>
        ) : displayEntries.length === 0 ? (
          <div className="flex items-center justify-center py-16">
            <div className="text-center">
              <Users size={40} className="text-text-muted/20 mx-auto mb-3" />
              <p className="text-sm text-text-muted/40">No rankings yet</p>
              <p className="text-xs text-text-muted/30 mt-1">Complete designs to start climbing!</p>
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            {/* Rank 1-3 highlighted entries */}
            {displayEntries.slice(0, 3).map((entry, index) => (
              <LeaderboardEntry
                key={`${entry.userId}-${currentCategory}-${currentTimeRange}`}
                entry={entry}
                index={index}
                categoryConfig={categoryConfig}
              />
            ))}

            {/* Remaining entries */}
            {displayEntries.slice(3).map((entry, index) => (
              <LeaderboardEntry
                key={`${entry.userId}-${currentCategory}-${currentTimeRange}`}
                entry={entry}
                index={index + 3}
                categoryConfig={categoryConfig}
              />
            ))}
          </div>
        )}
      </div>

      {/* Footer with info and CTA */}
      <div className="px-4 sm:px-5 py-3 sm:py-4 bg-primary/5 border-t border-white/20 text-center shrink-0">
        <p className="text-[10px] text-text-muted/40 font-medium">
          Rankings update every 5 minutes • Keep designing to climb higher!
        </p>
        {/* Competitive incentive */}
        {userRank > 10 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-3 px-3 py-2 bg-accent/10 rounded-xl border border-accent/20 inline-block"
          >
            <p className="text-[10px] text-accent font-medium flex items-center gap-1">
              <Zap size={12} />
              {10 - userRank > 0 ? `#${10 - userRank} spots from Top 10!` : 'So close to Top 10!'}
            </p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
