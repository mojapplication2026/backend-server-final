import { seed } from "../database/seed";
import { tasks } from "../database/testData/tasks";

const runSeed = async () => {
  await seed(tasks);

  console.log("Database seeded successfully!");
};
runSeed();
