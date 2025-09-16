// Chip repository interface - contract for chip data operations
import type { Chip } from '../entities/Chip';

export interface IChipRepository {
  add(chip: Omit<Chip, 'id'>): Promise<Chip>;
  remove(id: string): Promise<void>;
  update(chip: Chip): Promise<Chip>;
  getAll(): Promise<Chip[]>;
}
