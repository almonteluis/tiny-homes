import { useState, useEffect } from 'react';
import { X, Link, Download, Check, Share2, Copy, Sparkles, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDesignStore } from '../../stores/designStore';
import {
  exportCanvasToPng,
  generateShareableUrl,
  generateShareableText,
  getSocialShareUrls,
  copyToClipboard,
} from '../../utils/exportUtils';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Social platforms with their branding
const SOCIAL_PLATFORMS = [
  {
    name: 'twitter',
    label: 'Twitter',
    icon: '𝕊',
    color: '#1DA1F2',
    hoverColor: '#1a8cd8',
    gradient: 'from-sky-400 to-sky-500',
  },
  {
    name: 'facebook',
    label: 'Facebook',
    icon: 'f',
    iconFamily: 'Font Awesome',
    color: '#4267B2',
    hoverColor: '#365899',
    gradient: 'from-blue-500 to-blue-600',
  },
  {
    name: 'linkedin',
    label: 'LinkedIn',
    icon: 'in',
    iconFamily: 'Font Awesome',
    color: '#0077B5',
    hoverColor: '#006396',
    gradient: 'from-blue-600 to-blue-700',
  },
];

// Persuasive copy for sharing - Enhanced with social proof and benefits
const SHARE_MESSAGES = {
  title: 'Showcase Your Design',
  description: 'Inspire others with your tiny house masterpiece!',
  socialProof: 'Join thousands of designers sharing their creations',
  incentive: 'Share to get feedback and unlock community badges!',
};

export function ShareModal({ isOpen, onClose }: ShareModalProps) {
  const designStore = useDesignStore();

  const [shareUrl, setShareUrl] = useState<string>('');
  const [shareText, setShareText] = useState<string>('');
  const [socialUrls, setSocialUrls] = useState<ReturnType<typeof getSocialShareUrls> | null>(null);
  const [copied, setCopied] = useState<'url' | 'text' | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [designName, setDesignName] = useState('');

  // Generate share content when modal opens
  useEffect(() => {
    if (isOpen) {
      const snapshot = designStore.getSnapshot();

      // Generate shareable URL
      const url = generateShareableUrl(snapshot);
      setShareUrl(url);

      // Generate shareable text
      const text = generateShareableText(
        designName || 'My Tiny Home',
        snapshot.houseType,
        snapshot.rooms.length,
        snapshot.furniture.length
      );
      setShareText(text);

      // Generate social URLs
      setSocialUrls(getSocialShareUrls(text, url));
    }
  }, [isOpen, designStore, designName]);

  const handleCopyUrl = async () => {
    const success = await copyToClipboard(shareUrl);
    if (success) {
      setCopied('url');
      setTimeout(() => setCopied(null), 2000);
    }
  };

  const handleCopyText = async () => {
    const success = await copyToClipboard(shareText);
    if (success) {
      setCopied('text');
      setTimeout(() => setCopied(null), 2000);
    }
  };

  const handleExportImage = async () => {
    setIsExporting(true);

    try {
      // Find the canvas element
      const canvas = document.querySelector('canvas');
      if (!canvas) {
        throw new Error('Canvas not found');
      }

      await exportCanvasToPng(canvas as HTMLCanvasElement, designName || 'my-tiny-home-design');
    } catch (error) {
      console.error('Failed to export image:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const handleSocialShare = (url: string) => {
    window.open(url, '_blank', 'width=600,height=400');
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="pointer-events-auto w-full max-w-lg"
            >
              <div className="bg-surface/95 backdrop-blur-md border-2 border-white/50 rounded-[2rem] shadow-2xl overflow-hidden">
                {/* Header */}
                <div className="p-6 border-b border-white/20">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/10 flex items-center justify-center">
                          <Share2 size={26} className="text-accent" />
                        </div>
                        <motion.div
                          className="absolute inset-0 rounded-2xl bg-accent/20 blur-lg"
                          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      </div>
                      <div>
                        <h2 className="text-2xl font-display font-bold text-primary">
                          {SHARE_MESSAGES.title}
                        </h2>
                        <p className="text-sm text-text-muted">
                          {SHARE_MESSAGES.description}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={onClose}
                      className="w-10 h-10 rounded-xl bg-primary/5 hover:bg-primary/10 flex items-center justify-center transition-all hover:scale-105"
                      aria-label="Close"
                    >
                      <X size={22} className="text-text-muted" />
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
                  {/* Design Name Input */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <label className="flex items-center gap-2 text-sm font-sans font-semibold text-primary mb-2">
                      <Sparkles size={16} className="text-accent" />
                      Design Name
                    </label>
                    <input
                      type="text"
                      value={designName}
                      onChange={(e) => setDesignName(e.target.value)}
                      placeholder="My Dream Tiny Home"
                      className="w-full px-4 py-3 rounded-xl border-2 border-primary/20 focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/20 font-sans bg-white/50 transition-all"
                    />
                  </motion.div>

                  {/* Share URL Section */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <label className="flex items-center gap-2 text-sm font-sans font-semibold text-primary mb-2">
                      <Link size={16} className="text-primary" />
                      Share Your Design
                    </label>
                    <div className="flex gap-3">
                      <div className="flex-1 relative">
                        <input
                          type="text"
                          value={shareUrl}
                          readOnly
                          className="w-full px-4 py-3 rounded-xl border-2 border-primary/20 bg-white/50 font-sans text-sm truncate pr-10"
                        />
                        {/* Truncate indicator */}
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 w-16 bg-gradient-to-l from-white/50 to-transparent h-6 pointer-events-none" />
                      </div>
                      <button
                        onClick={handleCopyUrl}
                        className="px-5 py-3 bg-primary text-white rounded-xl hover:bg-primary/90 transition-all flex items-center gap-2 shadow-md hover:shadow-lg active:scale-95"
                      >
                        {copied === 'url' ? <Check size={18} /> : <Copy size={18} />}
                        <span className="hidden sm:inline">{copied === 'url' ? 'Copied!' : 'Copy'}</span>
                      </button>
                    </div>
                  </motion.div>

                  {/* Share Text Section */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <label className="text-sm font-sans font-semibold text-primary mb-2 block">
                      Your Message
                    </label>
                    <textarea
                      value={shareText}
                      readOnly
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border-2 border-primary/20 bg-white/50 font-sans text-sm resize-none custom-scrollbar"
                    />
                    <button
                      onClick={handleCopyText}
                      className="mt-2 px-4 py-2.5 bg-white/50 text-primary rounded-xl hover:bg-white/70 transition-all font-sans text-sm flex items-center gap-2 w-full"
                    >
                      {copied === 'text' ? <Check size={16} /> : <Copy size={16} />}
                      {copied === 'text' ? 'Message copied!' : 'Copy message'}
                    </button>
                  </motion.div>

                  {/* Social Share Buttons */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <label className="flex items-center gap-2 text-sm font-sans font-semibold text-primary mb-3">
                      <Users size={16} className="text-primary" />
                      Share With Friends
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {socialUrls && SOCIAL_PLATFORMS.map((platform) => {
                        const url = socialUrls[platform.name as keyof typeof socialUrls];
                        if (!url) return null;

                        return (
                          <button
                            key={platform.name}
                            onClick={() => handleSocialShare(url)}
                            className={`
                              relative overflow-hidden group
                              px-4 py-4 rounded-xl
                              bg-gradient-to-br ${platform.gradient}
                              text-white font-sans font-semibold
                              transition-all duration-200
                              hover:shadow-lg hover:-translate-y-1
                              active:scale-95
                            `}
                          >
                            <div className="flex flex-col items-center gap-2">
                              <span className="text-2xl">{platform.icon}</span>
                              <span className="text-xs">{platform.label}</span>
                            </div>
                            {/* Shimmer effect on hover */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                          </button>
                        );
                      })}
                    </div>

                    {/* Social proof */}
                    <p className="text-xs text-text-muted/60 text-center mt-3 font-medium">
                      {SHARE_MESSAGES.socialProof}
                    </p>
                  </motion.div>

                  {/* Export Image Button */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <label className="flex items-center gap-2 text-sm font-sans font-semibold text-primary mb-3">
                      <Download size={16} className="text-primary" />
                      Download Your Design
                    </label>
                    <button
                      onClick={handleExportImage}
                      disabled={isExporting}
                      className={`
                        w-full flex items-center justify-center gap-3
                        px-6 py-4 bg-gradient-to-r from-accent to-accent/80
                        text-white rounded-2xl font-sans font-semibold
                        transition-all duration-200
                        ${isExporting ? 'opacity-70 cursor-wait' : 'hover:shadow-xl hover:-translate-y-1 active:scale-95'}
                        disabled:opacity-50
                      `}
                    >
                      {isExporting ? (
                        <>
                          <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Exporting...</span>
                        </>
                      ) : (
                        <>
                          <Download size={22} />
                          <span>Download as PNG</span>
                        </>
                      )}
                    </button>
                    <p className="text-xs text-text-muted/50 text-center mt-2 font-sans">
                      High-quality image of your floor plan ready to share
                    </p>
                  </motion.div>
                </div>

                {/* Footer with incentive */}
                <div className="p-6 border-t border-white/20 bg-primary/5">
                  <div className="flex items-center justify-center gap-2 text-xs text-text-muted/60">
                    <Sparkles size={14} className="text-accent" />
                    <span>{SHARE_MESSAGES.incentive}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
