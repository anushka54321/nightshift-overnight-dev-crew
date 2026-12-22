// SonarCloud client module - Handles API demo and parsing logic

interface SonarIssue {
  id: string;
  severity: string;
  type: string;
  message: string;
  component: string;
  line?: number;
}

class SonarCloudClient {
  private isDemoMode: boolean;

  constructor(isDemoMode = true) {
    this.isDemoMode = isDemoMode;
  }

  async fetchIssues(): Promise<SonarIssue[]> {
    if (this.isDemoMode) {
      return this.getDemoIssues();
    }
    // Real API logic would go here once credentials are provided
    throw new Error("Real SonarCloud API integration is not implemented.");
  }

  private getDemoIssues(): SonarIssue[] {
    return [
      {
        id: "AXy12345",
        severity: "CRITICAL",
        type: "BUG",
        message: "Null pointer dereference",
        component: "src/utils/helpers.ts",
        line: 42,
      },
      {
        id: "AXy67890",
        severity: "MAJOR",
        type: "CODE_SMELL",
        message: "Use a more descriptive variable name",
        component: "src/services/authService.ts",
      },
      {
        id: "AXy99999",
        severity: "MINOR",
        type: "VULNERABILITY",
        message: "Potential XSS in user input handling",
        component: "src/controllers/userController.js",
        line: 87,
      },
    ];
  }
}

export { SonarCloudClient, SonarIssue };