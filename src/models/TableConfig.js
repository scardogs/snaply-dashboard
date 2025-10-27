export class TableConfig {
  constructor(data) {
    this.type = data.type || "onboarding_table";
    this.columnOrder = data.columnOrder || [];
    this.dynamicColumns = data.dynamicColumns || [];
    this.modalColumns = data.modalColumns || [];
    this.rowOrder = data.rowOrder || [];
    this.createdAt = data.createdAt || new Date();
    this.updatedAt = data.updatedAt || new Date();
  }

  toJSON() {
    return {
      type: this.type,
      columnOrder: this.columnOrder,
      dynamicColumns: this.dynamicColumns,
      modalColumns: this.modalColumns,
      rowOrder: this.rowOrder,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }

  static fromJSON(data) {
    return new TableConfig(data);
  }
}

