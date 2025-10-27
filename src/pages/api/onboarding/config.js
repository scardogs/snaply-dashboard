import clientPromise from "../../../lib/mongodb";
import { TableConfig } from "../../../models/TableConfig";

export default async function handler(req, res) {
  const { method } = req;

  try {
    const client = await clientPromise;
    const db = client.db("snaplydb");
    const tableConfigs = db.collection("table_configs");

    switch (method) {
      case "GET":
        console.log("🔍 LOADING TABLE CONFIG FROM DATABASE...");
        const config = await tableConfigs.findOne({ type: "onboarding_table" });
        if (config) {
          console.log("✅ COLUMN ARRANGEMENT LOADED:", {
            columnOrder: config.columnOrder,
            rowOrder: config.rowOrder,
            dynamicColumns: config.dynamicColumns?.length || 0,
            modalColumns: config.modalColumns?.length || 0,
          });
          res.status(200).json(TableConfig.fromJSON(config).toJSON());
        } else {
          console.log("⚠️ NO CONFIG FOUND - USING DEFAULT ARRANGEMENT");
          const defaultConfig = new TableConfig({
            type: "onboarding_table",
            columnOrder: [
              "name",
              "email",
              "department",
              "position",
              "startDate",
              "status",
            ],
            dynamicColumns: [],
            modalColumns: [],
            rowOrder: [],
          });
          res.status(200).json(defaultConfig.toJSON());
        }
        break;

      case "POST":
        console.log("💾 SAVING TABLE CONFIG TO DATABASE...");
        const { columnOrder, dynamicColumns, modalColumns, rowOrder } =
          req.body;

        console.log("📊 COLUMN ARRANGEMENT BEING SAVED:", {
          columnOrder: columnOrder,
          rowOrder: rowOrder,
          dynamicColumns: dynamicColumns?.length || 0,
          modalColumns: modalColumns?.length || 0,
        });

        const tableConfig = new TableConfig({
          type: "onboarding_table",
          columnOrder: columnOrder || [],
          dynamicColumns: dynamicColumns || [],
          modalColumns: modalColumns || [],
          rowOrder: rowOrder || [],
          updatedAt: new Date(),
        });

        const result = await tableConfigs.updateOne(
          { type: "onboarding_table" },
          { $set: tableConfig.toJSON() },
          { upsert: true }
        );

        console.log("✅ COLUMN ARRANGEMENT SAVED SUCCESSFULLY:", {
          matchedCount: result.matchedCount,
          modifiedCount: result.modifiedCount,
          upsertedCount: result.upsertedCount,
          upsertedId: result.upsertedId,
        });
        res.status(200).json({
          message: "Table configuration saved successfully",
          result: result,
        });
        break;

      default:
        res.setHeader("Allow", ["GET", "POST"]);
        res.status(405).end(`Method ${method} Not Allowed`);
    }
  } catch (error) {
    console.error("Table config API error:", error);
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
}
