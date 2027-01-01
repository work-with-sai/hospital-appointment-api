
import prisma from './lib/prisma.js';

// Create a doctor
export async function createDoctor(
  name: string,
  specialty: string,
  email: string
) {
  return await prisma.doctor.create({
    data: {
      name,
      specialty,
      email,
    },
  });
}

// Get one doctor
export async function getDoctor(id: number) {
  const doctor = await prisma.doctor.findUnique({
    where: { id },
  });

  if (!doctor) {
    throw new Error('Doctor not found');
  }

  return doctor;
}

// List doctors by specialty
export async function listDoctorsBySpecialty(specialty: string) {
  return await prisma.doctor.findMany({
    where: {
      specialty: {
        equals: specialty,
        mode: 'insensitive',
      },
    },
  });
}

// Delete a doctor
export async function deleteDoctor(id: number) {
  try {
    return await prisma.doctor.delete({
      where: { id },
    });
  } catch (error) {
    if (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      error.code === 'P2003'
    ) {
      throw new Error(
        'Cannot delete a doctor who still has appointments.'
      );
    }

    throw error;
  }
}
