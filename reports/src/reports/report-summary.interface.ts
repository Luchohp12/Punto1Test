export interface ProgramByUniversity {
  universityId: string;
  universityName: string;
  totalPrograms: number;
}

export interface ReportSummary {
  generatedAt: string;
  programsByUniversity: ProgramByUniversity[];
  activeStudentsTotal: number;
}
