export type IntakeFormData = {
  patientName: string;
  patientPhone: string;
  equipmentType: string;
  insuranceNotes?: string;
};

export type ContactFormData = {
  fullName: string;
  phone: string;
  equipmentNotes: string;
};

export type TravelFormData = {
  fullName: string;
  phone: string;
  startDate: string;
  endDate: string;
  destinationNotes: string;
};

export function logLeadSubmission(
  source: string,
  data: Record<string, string | undefined>,
): void {
  console.log(`\n📥 NEW ${source.toUpperCase()} SUBMISSION:\n`, data);
}
