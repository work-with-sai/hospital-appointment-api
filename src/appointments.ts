
import prisma from './lib/prisma.js';

type AppointmentStatus = 'scheduled' | 'completed' | 'cancelled';

export async function bookAppointment(
  patientId: number,
  doctorId: number,
  appointmentDate: Date,
  notes?: string
) {
  return await prisma.appointment.create({
    data: {
      appointmentDate,
      ...(notes !== undefined ? { notes } : {}),
      patient: {
        connect: { id: patientId },
      },
      doctor: {
        connect: { id: doctorId },
      },
    },
    include: {
      patient: true,
      doctor: true,
    },
  });
}

export async function getAppointmentFull(id: number) {
  return await prisma.appointment.findUnique({
    where: { id },
    include: {
      patient: true,
      doctor: true,
    },
  });
}

export async function getDoctorUpcomingAppointments(doctorId: number) {
  return await prisma.appointment.findMany({
    where: {
      doctorId,
      appointmentDate: {
        gte: new Date(),
      },
      status: 'scheduled',
    },
    include: {
      patient: true,
    },
    orderBy: {
      appointmentDate: 'asc',
    },
  });
}

export async function setAppointmentStatus(
  id: number,
  status: AppointmentStatus
) {
  return await prisma.appointment.update({
    where: { id },
    data: { status },
  });
}

export async function cancelAllPatientAppointments(patientId: number) {
  return await prisma.appointment.updateMany({
    where: {
      patientId,
      status: 'scheduled',
    },
    data: {
      status: 'cancelled',
    },
  });
}

export async function deleteAppointment(id: number) {
  return await prisma.appointment.delete({
    where: { id },
  });
}
