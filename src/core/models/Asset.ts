export interface Asset {
  id: string;
  propertyId: string;
  parentAssetId?: string;
  name: string;
  type: string;
  category?: string;
  manufacturer?: string;
  model?: string;
  serialNumber?: string;
  purchaseDate?: Date;
  installDate?: Date;
  expectedLife?: number;
  replacementCost?: number;
  health: number;
  condition?: string;
  criticality?: string;
  locationId?: string;
  photoIds?: string[];
  documentIds?: string[];
  projectIds?: string[];
  maintenanceIds?: string[];
  inventoryIds?: string[];
  historyIds?: string[];
  tagIds?: string[];
  notes?: string;
  status?: string;
}