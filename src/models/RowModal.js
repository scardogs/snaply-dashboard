export class RowModal {
  constructor(data) {
    this.rowId = data.rowId;
    this.modalId = data.modalId;
    this.name = data.name || "";
    this.description = data.description || "";
    this.data = data.data || [];
    this.dynamicColumns = data.dynamicColumns || [];
    this.columnOrder = data.columnOrder || [];
    this.editingCell = data.editingCell || null;
    this.selectedRows = data.selectedRows || [];
    this.createdAt = data.createdAt || new Date();
    this.updatedAt = data.updatedAt || new Date();
  }

  toJSON() {
    return {
      rowId: this.rowId,
      modalId: this.modalId,
      name: this.name,
      description: this.description,
      data: this.data,
      dynamicColumns: this.dynamicColumns,
      columnOrder: this.columnOrder,
      editingCell: this.editingCell,
      selectedRows: this.selectedRows,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }

  static fromJSON(data) {
    return new RowModal(data);
  }
}

