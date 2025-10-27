import clientPromise from "../../../lib/mongodb";

export default async function handler(req, res) {
  const { method } = req;

  try {
    const client = await clientPromise;
    const db = client.db("snaplydb");
    const onboarding = db.collection("onboarding");

    switch (method) {
      case "GET":
        const data = await onboarding
          .find({})
          .sort({ createdAt: -1 })
          .toArray();
        res.status(200).json(data);
        break;

      case "POST":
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

        const newEmployee = {
          name,
          email,
          phone,
          department,
          position,
          startDate: new Date(startDate),
          status: status || "pending",
          notes: notes || "",
          createdAt: new Date(),
          updatedAt: new Date(),
        };

        const result = await onboarding.insertOne(newEmployee);
        res.status(201).json({ ...newEmployee, _id: result.insertedId });
        break;

      default:
        res.setHeader("Allow", ["GET", "POST"]);
        res.status(405).end(`Method ${method} Not Allowed`);
    }
  } catch (error) {
    console.error("Onboarding API error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
}
