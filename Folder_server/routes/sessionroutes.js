app.post("/api/session/request", async (req, res) => {
  const { studentId, tutorId } = req.body;

  try {
    // Check if a session already exists
    const existing = await Session.findOne({ studentId, tutorId });
    if (existing) {
      return res.status(400).json({ message: "Request already sent." });
    }

    const session = new Session({ studentId, tutorId });
    await session.save();

    res.status(200).json({ message: "Session request sent successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error requesting session" });
  }
});
