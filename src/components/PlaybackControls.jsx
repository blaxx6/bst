import { motion } from 'framer-motion';

/**
 * PlaybackControls - Bottom bar with speed control and play/pause buttons
 */
export default function PlaybackControls({
    speed,
    onSpeedChange,
    isPlaying,
    onPlayPause,
    onStepBack,
    onStepForward,
    onSkipToStart,
    onSkipToEnd,
    progress,
    canControl
}) {
    return (
        <div className="playback-controls">
            {/* Speed Control */}
            <div className="speed-control">
                <span className="speed-label">{speed.toFixed(1)}x</span>
                <input
                    type="range"
                    min="0.5"
                    max="3"
                    step="0.5"
                    value={speed}
                    onChange={(e) => onSpeedChange(parseFloat(e.target.value))}
                    className="speed-slider"
                />
                <span className="speed-value">{speed}x</span>
            </div>

            {/* Playback Buttons */}
            <div className="playback-buttons">
                <motion.button
                    className="playback-btn"
                    onClick={onSkipToStart}
                    disabled={!canControl}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    title="Skip to start"
                >
                    ⏮
                </motion.button>

                <motion.button
                    className="playback-btn"
                    onClick={onStepBack}
                    disabled={!canControl}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    title="Step back"
                >
                    ◀◀
                </motion.button>

                <motion.button
                    className="playback-btn play-btn"
                    onClick={onPlayPause}
                    disabled={!canControl}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    title={isPlaying ? 'Pause' : 'Play'}
                >
                    {isPlaying ? '⏸' : '▶'}
                </motion.button>

                <motion.button
                    className="playback-btn"
                    onClick={onStepForward}
                    disabled={!canControl}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    title="Step forward"
                >
                    ▶▶
                </motion.button>

                <motion.button
                    className="playback-btn"
                    onClick={onSkipToEnd}
                    disabled={!canControl}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    title="Skip to end"
                >
                    ⏭
                </motion.button>
            </div>

            {/* Progress Bar */}
            <div className="progress-bar">
                <div
                    className="progress-fill"
                    style={{ width: `${progress}%` }}
                />
                <div
                    className="progress-indicator"
                    style={{ left: `${progress}%` }}
                />
            </div>
        </div>
    );
}
