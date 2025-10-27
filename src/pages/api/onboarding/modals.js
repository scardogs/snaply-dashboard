import clientPromise from "../../../lib/mongodb";
import { RowModal } from "../../../models/RowModal";

export default async function handler(req, res) {
  const { method } = req;

  try {
    const client = await clientPromise;
    const db = client.db("snaplydb");
    const modals = db.collection("row_modals");

    switch (method) {
      case "GET":
        const allModals = await modals.find({}).toArray();
        const modalsByRow = {};
        allModals.forEach((modal) => {
          if (!modalsByRow[modal.rowId]) {
            modalsByRow[modal.rowId] = [];
          }
          modalsByRow[modal.rowId].push(RowModal.fromJSON(modal).toJSON());
        });
        res.status(200).json(modalsByRow);
        break;

      case "POST":
        const { rowId, modalData } = req.body;

        if (!rowId || !modalData) {
          return res.status(400).json({ message: "Missing required fields" });
        }

        const rowModal = new RowModal({
          rowId,
          modalId: modalData.id,
          ...modalData,
          updatedAt: new Date(),
        });

        const result = await modals.updateOne(
          { rowId, modalId: modalData.id },
          { $set: rowModal.toJSON() },
          { upsert: true }
        );

        console.log("Modal data saved:", result);
        res.status(200).json({
          message: "Modal data saved successfully",
          result: result,
        });
        break;

      case "DELETE":
        const { rowId: deleteRowId, modalId } = req.query;

        if (!deleteRowId || !modalId) {
          return res.status(400).json({ message: "Missing required fields" });
        }

        const deleteResult = await modals.deleteOne({
          rowId: deleteRowId,
          modalId,
        });

        console.log("Modal deleted:", deleteResult);
        res.status(200).json({
          message: "Modal deleted successfully",
          result: deleteResult,
        });
        break;

      default:
        res.setHeader("Allow", ["GET", "POST", "DELETE"]);
        res.status(405).end(`Method ${method} Not Allowed`);
    }
  } catch (error) {
    console.error("Modal API error:", error);
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
}
