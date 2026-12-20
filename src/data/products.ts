export const products = [
  {
    slug: "security",
    name: "Security",
    icon: "shield",
    summary: "Collect findings from your clusters and see which risks need attention.",
    description: "When findings are scattered across clusters, it’s hard to decide what to fix first. Akeletos plans to bring alerts and recommended actions into one place.",
    example: {
      title: "Review a privileged workload",
      steps: [
        ["Detect", "An in-cluster sensor finds a pod running in privileged mode and sends the finding to the central application."],
        ["Investigate", "The application alerts the operator and recommends checking which permissions the workload actually needs."],
        ["Act", "The operator reviews the workload with its owner and tests whether it can run with fewer privileges."],
      ],
    },
    components: [
      ["In-cluster sensor", "A sensor in each monitored cluster collects security findings and sends them to the central application."],
      ["Central application", "The application brings findings together across clusters, raises alerts, and recommends actions for operators to review."],
    ],
  },
  {
    slug: "services-and-stacks",
    name: "Services & Stacks",
    icon: "layers",
    summary: "Deploy standardized, hardened services in one cluster or across many.",
    description: "Repeating service setup across clusters makes it easy for configurations to drift. A standalone Kubernetes operator will handle deployment and configuration for you.",
    example: {
      title: "Update a stack across clusters",
      steps: [
        ["Define", "A team changes the configuration of a service stack shared by several clusters."],
        ["Coordinate", "The optional orchestrator coordinates the change across the selected clusters."],
        ["Apply", "Each local operator applies the updated settings to the services in its cluster."],
      ],
    },
    components: [
      ["Standalone operator", "The operator runs in your Kubernetes cluster and deploys and configures services and stacks using standardized, hardened settings."],
      ["Optional orchestrator", "For multiple clusters, a central orchestrator coordinates the individual operators. Each operator can also run independently."],
    ],
  },
  {
    slug: "backup-and-recovery",
    name: "Backup & Recovery",
    icon: "recovery",
    summary: "Back up your data and plan how to restore it after a disruption.",
    description: "A backup is only useful if you can restore it. Akeletos plans to make it easier for operators to back up data and practice recovery before an outage.",
    example: {
      title: "Rehearse a restore before maintenance",
      steps: [
        ["Back up", "Before the maintenance window, the operator takes a backup of the service data."],
        ["Restore", "The operator restores that backup in a separate test environment."],
        ["Verify", "The team checks that the service starts and that the expected records are readable before proceeding."],
      ],
    },
    components: [
      ["Backup", "Operators will use a dedicated tool to back up the data they need to bring a service back online."],
      ["Restore", "Operators will use a second tool to restore data from a backup. The deployment model and optional components are still open."],
    ],
  },
] as const;

export type Product = (typeof products)[number];

export function productUrl(product: Product) {
  return `${import.meta.env.BASE_URL}products/${product.slug}/`;
}
