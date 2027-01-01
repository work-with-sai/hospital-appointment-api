
import prisma from './lib/prisma.js';

async function main() {
  console.log('\n--- DOCTORS ---');
  const doctors = await prisma.doctor.findMany();
  console.log(doctors);

  console.log('\n--- PATIENTS ---');
  const patients = await prisma.patient.findMany();
  console.log(patients);

  console.log('\n--- APPOINTMENTS ---');
  const appointments = await prisma.appointment.findMany({
    include: {
      patient: true,
      doctor: true,
    },
  });
  console.log(appointments);
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
