import { BrickWall, DoorOpen, Droplets, Zap, type LucideIcon } from 'lucide-react';
import type { CategorySlug } from '@/lib/guides';

export const categoryIcons: Record<CategorySlug, LucideIcon> = {
  plumbing: Droplets,
  'walls-and-drywall': BrickWall,
  'doors-and-hardware': DoorOpen,
  electrical: Zap,
};
