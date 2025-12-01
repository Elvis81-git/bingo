export interface BingoCell {
  id: number;
  value: number;
  isSelected: boolean;
}

export interface GameState {
  cells: BingoCell[];
  linesCompleted: number;
  isWon: boolean;
}

export const GRID_SIZE = 6;
export const TOTAL_CELLS = GRID_SIZE * GRID_SIZE;
export const WIN_LINE_COUNT = 5;