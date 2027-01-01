
import prisma from './lib/prisma.js';

async function main() {
  // Clear existing data
  await prisma.appointment.deleteMany();
  await prisma.patient.deleteMany();
  await prisma.doctor.deleteMany();

  // Create doctors
  const doctor1 = await prisma.doctor.create({
    data: {
      name: 'Dr. Anjali',
      specialty: 'General Medicine',
      email: 'anjali@hospital.com',
    },
  });

  const doctor2 = await prisma.doctor.create({
    data: {
      name: 'Dr. Rahul',
      specialty: 'Cardiology',
      email: 'rahul@hospital.com',
    },
  });

  // Create patients
  const patient1 = await prisma.patient.create({
    data: {
      name: 'Aditi Mehra',
      email: 'aditi@hospital.com',
      phone: '9876543210',
      dateOfBirth: new Date('2000-05-15T00:00:00Z'),
    },
  });

  const patient2 = await prisma.patient.create({
    data: {
      name: 'Arjun Kumar',
      email: 'arjun@hospital.com',
      phone: '9876543211',
      dateOfBirth: new Date('1998-08-20T00:00:00Z'),
    },
  });

  // Create appointments
  await prisma.appointment.create({
    data: {
      appointmentDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      patientId: patient1.id,
      doctorId: doctor1.id,
      notes: 'Regular checkup',
    },
  });

  await prisma.appointment.create({
    data: {
      appointmentDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
      patientId: patient2.id,
      doctorId: doctor2.id,
      notes: 'Heart consultation',
    },
  });

  console.log('Seed complete!');
  console.log('Doctors: 2');
  console.log('Patients: 2');
  console.log('Appointments: 2');
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
