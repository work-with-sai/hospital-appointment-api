
import {
  createPatient,
  getPatient,
  searchPatients,
  updatePatientPhone,
  deletePatient,
} from './patients.js';

import {
  createDoctor,
  getDoctor,
  listDoctorsBySpecialty,
  deleteDoctor,
} from './doctors.js';

import {
  bookAppointment,
  getAppointmentFull,
  getDoctorUpcomingAppointments,
  setAppointmentStatus,
  deleteAppointment,
} from './appointments.js';

import prisma from './lib/prisma.js';

async function main() {
  const uniqueId = Date.now();

  console.log('\n--- CREATE PATIENT ---');

  const patient = await createPatient(
    'Test Patient',
    `testpatient${uniqueId}@hospital.com`,
    '9999999999',
    new Date('2001-01-01')
  );

  console.log(patient);

  console.log('\n--- GET PATIENT ---');
  console.log(await getPatient(patient.id));

  console.log('\n--- SEARCH PATIENTS ---');
  console.log(await searchPatients('Test'));

  console.log('\n--- UPDATE PATIENT PHONE ---');
  console.log(
    await updatePatientPhone(patient.id, '8888888888')
  );

  console.log('\n--- CREATE DOCTOR ---');

  const doctor = await createDoctor(
    'Dr. Test',
    'Neurology',
    `testdoctor${uniqueId}@hospital.com`
  );

  console.log(doctor);

  console.log('\n--- GET DOCTOR ---');
  console.log(await getDoctor(doctor.id));

  console.log('\n--- SEARCH DOCTORS BY SPECIALTY ---');
  console.log(await listDoctorsBySpecialty('Neurology'));

  console.log('\n--- BOOK APPOINTMENT ---');

  const appointment = await bookAppointment(
    patient.id,
    doctor.id,
    new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    'Test appointment'
  );

  console.log(appointment);

  console.log('\n--- GET APPOINTMENT ---');
  console.log(await getAppointmentFull(appointment.id));

  console.log('\n--- UPCOMING APPOINTMENTS ---');
  console.log(
    await getDoctorUpcomingAppointments(doctor.id)
  );

  console.log('\n--- UPDATE APPOINTMENT STATUS ---');
  console.log(
    await setAppointmentStatus(appointment.id, 'completed')
  );

  console.log('\n--- DELETE APPOINTMENT ---');
  console.log(await deleteAppointment(appointment.id));

  console.log('\n--- DELETE DOCTOR ---');
  console.log(await deleteDoctor(doctor.id));

  console.log('\n--- DELETE PATIENT ---');
  console.log(await deletePatient(patient.id));

  console.log('\nAll CRUD operations tested successfully!');
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
