import mongoose from 'mongoose';
import { ENV } from '../config/env';
import { seedQuestionsIfNeeded } from '../services/seedService';

async function runSeed() {
  try {
    console.log(`Connecting to MongoDB at ${ENV.MONGODB_URI}...`);
    await mongoose.connect(ENV.MONGODB_URI);

    const forceUpdate = process.argv.includes('--update');
    const result = await seedQuestionsIfNeeded({ forceUpdateContent: forceUpdate });

    console.log(
      `Seed complete -> Inserted: ${result.inserted}, Updated: ${result.updated}, Total in DB: ${result.total}`
    );
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err);
    process.exit(1);
  }
}

runSeed();
