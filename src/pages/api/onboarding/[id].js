import clientPromise from "../../../lib/mongodb";
import { ObjectId } from "mongodb";

export default async function handler(req, res) {
  const { method, query } = req;
  const { id } = query;

  if (!id) {
    return res.status(400).json({ message: "Employee ID is required" });
  }

  try {
    const client = await clientPromise;
    const db = client.db("snaplydb");
    const onboarding = db.collection("onboarding");

    switch (method) {
      case "GET":
        const employee = await onboarding.findOne({ _id: new ObjectId(id) });
        if (!employee) {
          return res.status(404).json({ message: "Employee not found" });
        }
        res.status(200).json(employee);
        break;

      case "PUT":
        const {
          name,
          email,
          phone,
          department,
          position,
          startDate,
          status,
          notes,
        } = req.body;

        if (
          !name ||
          !email ||
          !phone ||
          !department ||
          !position ||
          !startDate
        ) {
          return res.status(400).json({ message: "Missing required fields" });
        }

        const updateData = {
          name,
          email,
          phone,
          department,
          position,
          startDate: new Date(startDate),
          status: status || "pending",
          notes: notes || "",
          updatedAt: new Date(),
        };

        const result = await onboarding.updateOne(
          { _id: new ObjectId(id) },
          { $set: updateData }
        );

        if (result.matchedCount === 0) {
          return res.status(404).json({ message: "Employee not found" });
        }

        const updatedEmployee = await onboarding.findOne({
          _id: new ObjectId(id),
        });
        res.status(200).json(updatedEmployee);
        break;

      case "DELETE":
        const deleteResult = await onboarding.deleteOne({
          _id: new ObjectId(id),
        });

        if (deleteResult.deletedCount === 0) {
          return res.status(404).json({ message: "Employee not found" });
        }

        res.status(200).json({ message: "Employee deleted successfully" });
        break;

      default:
        res.setHeader("Allow", ["GET", "PUT", "DELETE"]);
        res.status(405).end(`Method ${method} Not Allowed`);
    }
  } catch (error) {
    console.error("Onboarding item API error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
}
