
import prisma from './lib/prisma.js';

export async function createPatient(
  name: string,
  email: string,
  phone: string,
  dateOfBirth: Date
) {
  return await prisma.patient.create({
    data: {
      name,
      email,
      phone,
      dateOfBirth,
    },
  });
}

export async function getPatient(id: number) {
  const patient = await prisma.patient.findUnique({
    where: { id },
  });

  if (!patient) {
    throw new Error('Patient not found');
  }

  return patient;
}

export async function searchPatients(name: string) {
  return await prisma.patient.findMany({
    where: {
      name: {
        contains: name,
        mode: 'insensitive',
      },
    },
  });
}

export async function updatePatientPhone(
  id: number,
  phone: string
) {
  return await prisma.patient.update({
    where: { id },
    data: { phone },
  });
}

export async function deletePatient(id: number) {
  return await prisma.patient.delete({
    where: { id },
  });
}
