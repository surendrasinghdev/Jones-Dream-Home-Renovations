import { Bath, CookingPot, DoorOpen, Fence, Grid3x3, House, HousePlus, Layers, PaintRoller, Ruler, Rows3, Warehouse, type LucideIcon } from "lucide-react";

export const serviceIcons: Record<string, LucideIcon> = {
  kitchens: CookingPot, bathrooms: Bath, "full-remodels": House, flooring: Layers, tile: Grid3x3, "trim-stairs": Ruler,
  decks: Rows3, "screened-porches": Fence, additions: HousePlus, "windows-doors": DoorOpen, roofing: Warehouse, painting: PaintRoller,
};
