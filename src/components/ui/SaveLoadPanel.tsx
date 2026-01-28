import { useState, useEffect } from "react";
import { useDesignStore } from "../../stores/designStore";
import { useGameStateStore } from "../../stores/gameStateStore";
import { useBudgetStore } from "../../stores/budgetStore";
import { useToolStore } from "../../stores/toolStore";
import { useAchievementStore } from "../../stores/achievementStore";
import { useXPStore } from "../../stores/xpStore";
import { useBudgetCalculation } from "../../hooks/useBudgetCalculation";
import {
  getSavedDesigns,
  saveNamedDesign,
  deleteSavedDesign,
  serializeDesignState,
  deserializeDesignState,
  getStorageUsage,
  type SavedDesign,
} from "../../utils/persistence";
import { useChallengeVerification } from "../../hooks/useChallengeVerification";

interface SaveLoadPanelProps {
  isOpen: boolean;
  onClose: () => void;
  lastSaveStatus?: "idle" | "saving" | "saved";
  onSave?: (designName: string) => void;
  onLoad?: (designName: string) => void;
}

export function SaveLoadPanel({
  isOpen,
  onClose,
  onSave,
  onLoad,
}: SaveLoadPanelProps) {
  const [savedDesigns, setSavedDesigns] = useState<SavedDesign[]>([]);
  const [saveName, setSaveName] = useState("");
  const [activeTab, setActiveTab] = useState<"save" | "load">("save");
  const [storageInfo, setStorageInfo] = useState({
    used: 0,
    total: 0,
    percentage: 0,
  });
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const designStore = useDesignStore();
  const gameStateStore = useGameStateStore();
  const budgetStore = useBudgetStore();
  const toolStore = useToolStore();
  const { incrementStat, unlockBadge } = useAchievementStore();
  const { addXP } = useXPStore();
  const { totalCost, budgetCap } = useBudgetCalculation();
  const { verifyAction } = useChallengeVerification();

  // Load saved designs and storage info
  useEffect(() => {
    if (isOpen) {
      setSavedDesigns(getSavedDesigns());
      setStorageInfo(getStorageUsage());
    }
  }, [isOpen]);

  const handleSave = () => {
    if (!saveName.trim()) {
      setFeedback({ type: "error", message: "Please enter a design name" });
      return;
    }

    const designSnapshot = designStore.getSnapshot();
    const serializedDesign = serializeDesignState(designSnapshot);

    const newDesign: SavedDesign = {
      id: `design_${Date.now()}`,
      name: saveName.trim(),
      timestamp: Date.now(),
      designState: serializedDesign,
      gameState: {
        selectedHouseType: gameStateStore.selectedHouseType,
        hasCompletedOnboarding: gameStateStore.hasCompletedOnboarding,
      },
      budgetState: {
        currentLevel: budgetStore.currentLevel,
        budgetEnabled: budgetStore.budgetEnabled,
      },
      toolState: {
        currentTool: toolStore.currentTool,
        roomColorIndex: toolStore.roomColorIndex,
      },
    };

    const success = saveNamedDesign(newDesign);

    if (success) {
      setFeedback({ type: "success", message: `Saved "${saveName}"` });
      setSaveName("");
      setSavedDesigns(getSavedDesigns());
      setStorageInfo(getStorageUsage());
      onSave?.(saveName);

      // --- Progression Logic ---
      incrementStat("designsCompleted");
      incrementStat("uniqueLayoutsCount"); // Simplification
      addXP(50, "Design Saved");

      // Check budget
      if (budgetCap !== null && totalCost > 0) {
        if (totalCost <= budgetCap) {
          incrementStat("underBudgetCount");
        }

        const percentRemaining = ((budgetCap - totalCost) / budgetCap) * 100;
        if (totalCost <= budgetCap && percentRemaining >= 10) {
          unlockBadge("bdg_efficient");
        }
      }

      // Verify Challenge
      verifyAction("SAVE_PLAN");

      // Clear feedback after 2 seconds
      setTimeout(() => setFeedback(null), 2000);
    } else {
      setFeedback({
        type: "error",
        message: "Failed to save. Storage may be full.",
      });
    }
  };

  const handleLoad = (design: SavedDesign) => {
    try {
      // Restore design state
      const designState = deserializeDesignState(design.designState);
      designStore.restoreSnapshot(designState);

      // Restore other states
      if (design.gameState.selectedHouseType) {
        gameStateStore.selectHouseType(design.gameState.selectedHouseType);
      }

      budgetStore.setLevel(design.budgetState.currentLevel);
      budgetStore.setBudgetEnabled(design.budgetState.budgetEnabled);

      toolStore.setTool(design.toolState.currentTool as any);
      toolStore.setRoomColorIndex(design.toolState.roomColorIndex);

      setFeedback({ type: "success", message: `Loaded "${design.name}"` });
      onLoad?.(design.name);

      // Close panel after successful load
      setTimeout(() => {
        onClose();
        setFeedback(null);
      }, 1000);
    } catch (e) {
      console.error("Failed to load design:", e);
      setFeedback({ type: "error", message: "Failed to load design" });
    }
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Delete design "${name}"?`)) {
      const success = deleteSavedDesign(id);
      if (success) {
        setSavedDesigns(getSavedDesigns());
        setStorageInfo(getStorageUsage());
        setFeedback({ type: "success", message: `Deleted "${name}"` });
        setTimeout(() => setFeedback(null), 2000);
      }
    }
  };

  const handleClearAll = () => {
    if (confirm("Clear the entire design? This cannot be undone.")) {
      designStore.clearDesign();
      setFeedback({ type: "success", message: "Design cleared" });
      setTimeout(() => {
        onClose();
        setFeedback(null);
      }, 1000);
    }
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  };

  const formatBytes = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-surface/95 backdrop-blur-md border border-white/50 rounded-[2rem] shadow-xl w-full max-w-2xl max-h-[80vh] flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-white/20">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-3xl font-display font-bold text-primary">
              Save & Load
            </h2>
            <button
              onClick={onClose}
              className="text-gray-600 hover:text-primary transition-colors text-2xl leading-none"
              aria-label="Close"
            >
              ×
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab("save")}
              className={`px-6 py-2 rounded-xl font-sans font-medium transition-all ${
                activeTab === "save"
                  ? "bg-primary text-white shadow-md"
                  : "bg-white/50 text-gray-600 hover:bg-white/70"
              }`}
            >
              Save Design
            </button>
            <button
              onClick={() => setActiveTab("load")}
              className={`px-6 py-2 rounded-xl font-sans font-medium transition-all ${
                activeTab === "load"
                  ? "bg-primary text-white shadow-md"
                  : "bg-white/50 text-gray-600 hover:bg-white/70"
              }`}
            >
              Load Design
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Feedback Message */}
          {feedback && (
            <div
              className={`mb-4 p-4 rounded-xl font-sans ${
                feedback.type === "success"
                  ? "bg-green-100 text-green-800 border border-green-300"
                  : "bg-red-100 text-red-800 border border-red-300"
              }`}
            >
              {feedback.message}
            </div>
          )}

          {activeTab === "save" ? (
            <div className="space-y-6">
              {/* Save Form */}
              <div>
                <label className="block text-sm font-sans font-medium text-gray-700 mb-2">
                  Design Name
                </label>
                <input
                  type="text"
                  value={saveName}
                  onChange={(e) => setSaveName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSave();
                  }}
                  placeholder="My Tiny Home Design"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/50 font-sans"
                />
              </div>

              <button
                onClick={handleSave}
                className="w-full px-6 py-3 bg-primary text-white rounded-xl font-sans font-medium hover:bg-primary/90 transition-colors shadow-md"
              >
                💾 Save Current Design
              </button>

              <div className="border-t border-gray-300 pt-4">
                <button
                  onClick={handleClearAll}
                  className="w-full px-6 py-3 bg-red-500 text-white rounded-xl font-sans font-medium hover:bg-red-600 transition-colors shadow-md"
                >
                  🗑️ Clear Entire Design
                </button>
                <p className="text-xs text-gray-500 mt-2 text-center font-sans">
                  This will remove all walls, rooms, and furniture
                </p>
              </div>

              {/* Storage Info */}
              <div className="bg-white/50 p-4 rounded-xl">
                <div className="flex justify-between text-sm font-sans text-gray-600 mb-2">
                  <span>Storage Usage</span>
                  <span>
                    {formatBytes(storageInfo.used)} /{" "}
                    {formatBytes(storageInfo.total)}
                  </span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all ${
                      storageInfo.percentage > 80
                        ? "bg-red-500"
                        : storageInfo.percentage > 60
                          ? "bg-amber-500"
                          : "bg-green-500"
                    }`}
                    style={{
                      width: `${Math.min(storageInfo.percentage, 100)}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {savedDesigns.length === 0 ? (
                <div className="text-center py-12 text-gray-500 font-sans">
                  <p className="text-lg">No saved designs yet</p>
                  <p className="text-sm mt-2">
                    Save your first design to see it here
                  </p>
                </div>
              ) : (
                savedDesigns
                  .sort((a, b) => b.timestamp - a.timestamp)
                  .map((design) => (
                    <div
                      key={design.id}
                      className="bg-white/70 p-4 rounded-xl border border-gray-200 hover:border-primary/50 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-sans font-bold text-lg text-primary">
                            {design.name}
                          </h3>
                          <p className="text-sm text-gray-500 font-sans mt-1">
                            {formatDate(design.timestamp)}
                          </p>
                          <div className="flex gap-3 text-xs text-gray-600 font-sans mt-2">
                            <span>🏠 {design.designState.houseType}</span>
                            <span>
                              🪑 {design.designState.furniture.length} items
                            </span>
                            <span>
                              🎨 {design.designState.rooms.length} rooms
                            </span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleLoad(design)}
                            className="px-4 py-2 bg-primary text-white rounded-lg font-sans text-sm hover:bg-primary/90 transition-colors"
                          >
                            Load
                          </button>
                          <button
                            onClick={() => handleDelete(design.id, design.name)}
                            className="px-3 py-2 bg-red-500 text-white rounded-lg font-sans text-sm hover:bg-red-600 transition-colors"
                            aria-label="Delete"
                          >
                            🗑️
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
