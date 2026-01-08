export interface EEEIntervention {
  title: string;
  description: string;
  expectedImpact: string;
  implementationDifficulty: 'Low' | 'Medium' | 'High';
}

export interface UrbanAnalysisResult {
  greenCoverPercentage: number;
  thermalAbsorptionRisk: {
    level: 'Low' | 'Medium' | 'High' | 'Critical';
    description: string;
    contributingFactors: string[];
  };
  infrastructureGaps: string[];
  eeeIntervention: EEEIntervention;
  locationContext?: string;
}

export interface AnalysisState {
  isLoading: boolean;
  error: string | null;
  result: UrbanAnalysisResult | null;
  image: string | null; // Base64 or URL
}