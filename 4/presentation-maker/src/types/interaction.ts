type ObjectDragPreview = {
  objectIds: string[];
  dx: number;
  dy: number;
};

type ObjectResizePreview = {
  objectId: string;
  width: number;
  height: number;
};

export type { ObjectDragPreview, ObjectResizePreview };
