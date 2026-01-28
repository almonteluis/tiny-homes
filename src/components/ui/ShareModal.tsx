import { useState, useEffect } from 'react';
import { X, Link, Download, Check, Twitter, Facebook, Linkedin } from 'lucide-react';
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

export function ShareModal({ isOpen, onClose }: ShareModalProps) {
  const designStore = useDesignStore();

  const [shareUrl, setShareUrl] = useState<string>('');
  const [shareText, setShareText] = useState<string>('');
  const [socialUrls, setSocialUrls] = useState<ReturnType<typeof getSocialShareUrls> | null>(null);
  const [copied, setCopied] = useState(false);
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
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleCopyText = async () => {
    const success = await copyToClipboard(shareText);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-surface/95 backdrop-blur-md border border-white/50 rounded-[2rem] shadow-xl w-full max-w-lg mx-4 overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-white/20">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-display font-bold text-primary">Share Your Design</h2>
            <button
              onClick={onClose}
              className="text-gray-600 hover:text-primary transition-colors text-2xl leading-none p-1"
              aria-label="Close"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          {/* Design Name Input */}
          <div>
            <label className="block text-sm font-sans font-medium text-gray-700 mb-2">
              Design Name (Optional)
            </label>
            <input
              type="text"
              value={designName}
              onChange={(e) => setDesignName(e.target.value)}
              placeholder="My Tiny Home Design"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/50 font-sans bg-white/50"
            />
          </div>

          {/* Share URL Section */}
          <div>
            <label className="block text-sm font-sans font-medium text-gray-700 mb-2">
              Shareable Link
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={shareUrl}
                readOnly
                className="flex-1 px-4 py-3 rounded-xl border border-gray-300 bg-gray-50 font-sans text-sm truncate"
              />
              <button
                onClick={handleCopyUrl}
                className="px-4 py-3 bg-primary text-white rounded-xl hover:bg-primary/90 transition-colors flex items-center gap-2"
              >
                {copied ? <Check size={18} /> : <Link size={18} />}
                <span className="hidden sm:inline">{copied ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>
          </div>

          {/* Share Text Section */}
          <div>
            <label className="block text-sm font-sans font-medium text-gray-700 mb-2">
              Share Text
            </label>
            <textarea
              value={shareText}
              readOnly
              rows={4}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-gray-50 font-sans text-sm resize-none"
            />
            <button
              onClick={handleCopyText}
              className="mt-2 px-4 py-2 bg-white/50 text-primary rounded-xl hover:bg-white/70 transition-colors font-sans text-sm flex items-center gap-2"
            >
              {copied ? <Check size={16} /> : <Link size={16} />}
              {copied ? 'Text copied!' : 'Copy text'}
            </button>
          </div>

          {/* Social Share Buttons */}
          <div>
            <label className="block text-sm font-sans font-medium text-gray-700 mb-3">
              Share on Social Media
            </label>
            <div className="flex flex-wrap gap-3">
              {socialUrls && (
                <>
                  <button
                    onClick={() => handleSocialShare(socialUrls.twitter)}
                    className="flex items-center gap-2 px-4 py-3 bg-[#1DA1F2] text-white rounded-xl hover:bg-[#1a8cd8] transition-colors font-sans font-medium"
                  >
                    <Twitter size={20} />
                    <span>Twitter</span>
                  </button>
                  <button
                    onClick={() => handleSocialShare(socialUrls.facebook)}
                    className="flex items-center gap-2 px-4 py-3 bg-[#4267B2] text-white rounded-xl hover:bg-[#365899] transition-colors font-sans font-medium"
                  >
                    <Facebook size={20} />
                    <span>Facebook</span>
                  </button>
                  <button
                    onClick={() => handleSocialShare(socialUrls.linkedIn)}
                    className="flex items-center gap-2 px-4 py-3 bg-[#0077B5] text-white rounded-xl hover:bg-[#006396] transition-colors font-sans font-medium"
                  >
                    <Linkedin size={20} />
                    <span>LinkedIn</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Export Image Button */}
          <div>
            <label className="block text-sm font-sans font-medium text-gray-700 mb-2">
              Export as Image
            </label>
            <button
              onClick={handleExportImage}
              disabled={isExporting}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-accent text-white rounded-xl hover:bg-accent/90 transition-colors font-sans font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isExporting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Exporting...</span>
                </>
              ) : (
                <>
                  <Download size={20} />
                  <span>Download as PNG</span>
                </>
              )}
            </button>
            <p className="text-xs text-gray-500 mt-2 text-center font-sans">
              Downloads a high-quality image of your floor plan
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-white/20">
          <button
            onClick={onClose}
            className="w-full px-6 py-3 bg-white/50 text-primary rounded-xl hover:bg-white/70 transition-colors font-sans font-medium"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
