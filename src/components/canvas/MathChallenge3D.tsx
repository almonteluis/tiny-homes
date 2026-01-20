import { Html } from '@react-three/drei';
import {
    X,
    Lightbulb,
    ChevronLeft,
    Check,
    XCircle,
    Trophy,
} from 'lucide-react';
import { useQuestionStore } from '../../stores/questionStore';
import { useDesignStore } from '../../stores/designStore';

// --- Internal Components (Copied/Adapted from original MathChallenge) ---

// Internal Components removed as they are now inlined

// --- Main 3D Component ---

export function MathChallenge3D() {
    const {
        currentChallenge,
        submitAnswer,
        toggleHint,
        nextQuestion,
        previousQuestion,
        completeChallenge,
        resetChallenge,
        startChallenge
    } = useQuestionStore();

    const { rooms, gridWidth, gridHeight } = useDesignStore();

    // If no active challenge, render nothing
    if (!currentChallenge) return null;

    const { questions, currentQuestionIndex, isComplete } = currentChallenge;
    const currentQuestion = questions[currentQuestionIndex];

    // Find target room centroid for positioning
    let position: [number, number, number] = [gridWidth / 2, 5, gridHeight / 2];

    if (currentQuestion && !isComplete) {
        const targetRoom = rooms.find(r => r.id === currentQuestion.roomId);
        if (targetRoom && targetRoom.cells.length > 0) {
            // Parse all cells
            const cells = targetRoom.cells.map(key => {
                const [x, y] = key.split(',').map(Number);
                return { x, y };
            });

            if (currentQuestion.type === 'area') {
                // Area: Position at centroid (Center of the room)
                let sumX = 0;
                let sumY = 0;
                cells.forEach(cell => {
                    sumX += cell.x;
                    sumY += cell.y;
                });
                const centerX = (sumX / cells.length) + 0.5;
                const centerY = (sumY / cells.length) + 0.5;
                position = [centerX, 6, centerY];

            } else {
                // Perimeter: Position at the rightmost edge (Max X)
                // This makes it clear we are talking about the boundary
                let maxX = -Infinity;
                let yForMaxX = 0;

                cells.forEach(cell => {
                    if (cell.x > maxX) {
                        maxX = cell.x;
                        yForMaxX = cell.y;
                    }
                });

                // Position slightly outside the right edge
                // Use the center of that right-most cell's Y, plus padding on X
                position = [maxX + 1.2, 6, yForMaxX + 0.5];
            }
        }
    } else if (isComplete) {
        // Center it for results
        position = [gridWidth / 2, 8, gridHeight / 2];
    }


    const allAnswered = questions.every(q => q.userAnswer !== null);
    const isFirstQuestion = currentQuestionIndex === 0;
    const isLastQuestion = currentQuestionIndex === questions.length - 1;

    const handleClose = () => {
        resetChallenge();
    };

    const handleRestart = () => {
        resetChallenge();
        if (rooms.length > 0) {
            startChallenge(rooms);
        }
    };

    return (
        <Html
            position={position}
            distanceFactor={15}
            zIndexRange={[100, 0]}
            style={{
                transition: 'all 0.5s ease-out',
            }}
        >
            <div
                className="pointer-events-auto flex flex-col items-center"
                onPointerDown={(e) => e.stopPropagation()}
            >
                {isComplete ? (
                    // Result State (Simple Card)
                    <div className="bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-xl flex flex-col items-center gap-4 min-w-[250px] animate-fade-in">
                        <Trophy className="text-yellow-500 w-12 h-12" />
                        <div className="text-center">
                            <h3 className="font-bold text-lg text-gray-800">Challenge Complete!</h3>
                            <p className="text-gray-600">Score: {currentChallenge.score} / {currentChallenge.totalQuestions}</p>
                        </div>
                        <div className="flex gap-2 w-full">
                            <button onClick={handleClose} className="flex-1 py-2 rounded-xl border border-gray-200 text-sm hover:bg-gray-50">Close</button>
                            <button onClick={handleRestart} className="flex-1 py-2 rounded-xl bg-primary text-white text-sm hover:bg-primary/90">Retry</button>
                        </div>
                    </div>
                ) : (
                    // Blueprint Annotation State
                    <>
                        {/* Connecting Line */}
                        <div className="h-8 w-px bg-blue-500/50 mb-1" />

                        {/* Annotation Box */}
                        <div className="bg-slate-900/90 backdrop-blur-md text-white border border-blue-500/30 rounded-lg shadow-2xl overflow-hidden min-w-[280px] max-w-[320px] animate-fade-in origin-bottom">

                            {/* Header / Type */}
                            <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/10">
                                <div className="flex items-center gap-2">
                                    <span className={`text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded ${currentQuestion.type === 'area' ? 'bg-blue-500/20 text-blue-300' : 'bg-purple-500/20 text-purple-300'}`}>
                                        {currentQuestion.type === 'area' ? 'AREA' : 'PERIMETER'}
                                    </span>
                                    <span className="text-xs text-white/50 font-mono">Q{currentQuestionIndex + 1}/{questions.length}</span>
                                </div>
                                <button onClick={handleClose} className="text-white/40 hover:text-white transition-colors">
                                    <X size={14} />
                                </button>
                            </div>

                            <div className="p-4 space-y-4">
                                {/* Question */}
                                <p className="text-sm font-light leading-relaxed text-blue-50">
                                    {currentQuestion.prompt}
                                </p>

                                {/* Hint Toggle */}
                                {currentQuestion.showHint && (
                                    <div className="text-xs text-amber-300/90 bg-amber-900/20 p-2 rounded border border-amber-500/20">
                                        {currentQuestion.hint}
                                    </div>
                                )}

                                {/* Controls */}
                                <div className="flex items-center gap-2">
                                    <div className="relative flex-1">
                                        <input
                                            type="number"
                                            placeholder="?"
                                            autoFocus
                                            disabled={currentQuestion.userAnswer !== null}
                                            className={`w-full bg-black/20 border ${currentQuestion.userAnswer !== null ? (currentQuestion.isCorrect ? 'border-green-500/50 text-green-400' : 'border-red-500/50 text-red-400') : 'border-white/20 focus:border-blue-400'} rounded px-3 py-1.5 text-sm outline-none font-mono transition-colors`}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    const val = parseFloat((e.target as HTMLInputElement).value);
                                                    if (!isNaN(val)) submitAnswer(currentQuestionIndex, val);
                                                }
                                            }}
                                        />
                                        <span className="absolute right-3 top-1.5 text-xs text-white/30">{currentQuestion.unit}</span>
                                    </div>

                                    {currentQuestion.userAnswer === null ? (
                                        <button
                                            className="p-1.5 rounded bg-white/10 hover:bg-white/20 text-white/70 hover:text-white transition-colors"
                                            onClick={() => toggleHint(currentQuestionIndex)}
                                            title="Hint"
                                        >
                                            <Lightbulb size={16} />
                                        </button>
                                    ) : (
                                        <div className="flex gap-1">
                                            {currentQuestion.isCorrect ? <Check size={18} className="text-green-400" /> : <XCircle size={18} className="text-red-400" />}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Footer Nav */}
                            <div className="flex border-t border-white/10 divide-x divide-white/10">
                                <button
                                    disabled={isFirstQuestion}
                                    onClick={previousQuestion}
                                    className="flex-1 py-1.5 hover:bg-white/5 disabled:opacity-30 disabled:hover:bg-transparent transition-colors flex justify-center"
                                >
                                    <ChevronLeft size={16} className="text-white/70" />
                                </button>

                                {isLastQuestion ? (
                                    <button
                                        disabled={!allAnswered}
                                        onClick={completeChallenge}
                                        className="flex-[2] py-1.5 bg-green-500/20 hover:bg-green-500/30 text-green-300 text-xs font-medium uppercase tracking-wide transition-colors disabled:opacity-30 disabled:hover:bg-green-500/20"
                                    >
                                        Finish
                                    </button>
                                ) : (
                                    <button
                                        onClick={nextQuestion}
                                        className="flex-[2] py-1.5 hover:bg-white/5 text-xs font-medium uppercase tracking-wide text-white/70 hover:text-white transition-colors"
                                    >
                                        Next
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Anchor Dot */}
                        <div className="w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)] mt-1" />
                    </>
                )}
            </div>
        </Html>
    );
}
