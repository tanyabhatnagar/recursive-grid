'use client';

import { useState } from 'react';
import Box from './Box';
import styles from './Grid.module.css';

interface GridProps {
    onReset?: () => void;
}

export default function Grid() {
    const [grid, setGrid] = useState<number[]>(Array(9).fill(0));

    const handleBoxClick = (index: number) => {
        if (grid[index] >= 15) return;

        const newGrid = [...grid];
        newGrid[index]++;

        const queue = [index];

        while (queue.length > 0) {
            const currIdx = queue.shift()!;
            const val = newGrid[currIdx];

            // Rule A: Divisible by 3 -> Decrement RIGHT
            if (val % 3 === 0) {
                const isLastColumn = (currIdx + 1) % 3 === 0;
                if (!isLastColumn) {
                    const rightIdx = currIdx + 1;
                    if (newGrid[rightIdx] < 15) {
                        newGrid[rightIdx]--;
                        queue.push(rightIdx);
                    }
                }
            }

            // Rule B: Divisible by 5 -> Increment BELOW (+2)
            if (val % 5 === 0) {
                const isBottomRow = currIdx >= 6;
                if (!isBottomRow) {
                    const belowIdx = currIdx + 3;
                    if (newGrid[belowIdx] < 15) {
                        newGrid[belowIdx] += 2;
                        queue.push(belowIdx);
                    }
                }
            }
        }

        setGrid(newGrid);
    };

    const handleReset = () => {
        setGrid(Array(9).fill(0));
    };

    return (
        <>
            <div className={styles.gridWrapper}>
                <div className={styles.gridContainer}>
                    {grid.map((value, index) => (
                        <Box
                            key={index}
                            value={value}
                            isLocked={value >= 15}
                            onClick={() => handleBoxClick(index)}
                        />
                    ))}
                </div>
            </div>
        </>
    );
}
