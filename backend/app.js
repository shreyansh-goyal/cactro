const express = require("express");
const cors = require("cors");
const prisma = require("./prismaClient");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Release Checklist API is running 🚀");
});

app.get("/releases", async (req, res) => {
  try {
    const releases = await prisma.release.findMany();
    const response = releases.map((release) => ({
      ...release,
      status: getStatus(release.steps),
    }));

    return res.status(200).json(response);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

app.get("/releases/:id", async (req, res) => {
  try {
    const release = await prisma.release.findUnique({
      where: {
        id: req.params.id,
      },
    });

    if (!release) {
      return res.status(404).json({
        message: "Release not found",
      });
    }

    res.json({
      ...release,
      status: getStatus(release.steps),
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
});

app.post("/releases", async (req, res) => {
  try {
    const { name, date, additionalInfo } = req.body;

    const release = await prisma.release.create({
      data: {
        name,
        date: new Date(date),
        additionalInfo,
        steps: {
          "Pull request merged": false,
          "Md files updated": false,
          "Test cases Passing": false,
          "Github releases created": false,
          "Deployed in Demo": false,
          "Tested in Demo": false,
          "Deployed in Production": false,
        },
      },
    });

    res.status(201).json(release);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

app.patch("/releases/:id/steps", async (req, res) => {
  try {
    const { id } = req.params;
    const { step, completed } = req.body;

    const release = await prisma.release.findUnique({
      where: { id },
    });

    const updatedSteps = {
      ...release.steps,
      [step]: completed,
    };

    const updatedRelease = await prisma.release.update({
      where: { id },
      data: {
        steps: updatedSteps,
      },
    });

    const status = getStatus(updatedSteps);
    res.status(200).json({
      ...updatedRelease,
      status,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
});

app.patch("/releases/:id/info", async (req, res) => {
  try {
    const { id } = req.params;
    const { additionalInfo } = req.body;

    const release = await prisma.release.update({
      where: { id },
      data: {
        additionalInfo,
      },
    });

    res.json(release);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

app.delete("/releases/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.release.delete({
      where: { id },
    });

    res.status(200).json({
      message: "Release deleted successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

function getStatus(steps) {
  let totalSteps = 0;
  let completedSteps = 0;

  for (let step in updatedSteps) {
    totalSteps++;

    if (updatedSteps[step]) {
      completedSteps++;
    }
  }

  let status = "planned";

  if (completedSteps === totalSteps) {
    status = "done";
  } else if (completedSteps > 0) {
    status = "ongoing";
  }
  return status;
}

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
