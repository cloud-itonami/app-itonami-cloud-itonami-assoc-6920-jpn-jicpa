export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-6920-jpn-jicpa" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-69-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.jicpaindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc6920JpnJi" as const;
export const ONTOLOGY_DISPLAY_NAME = "JICPA Industry Self-Regulatory Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "A read-only reference ontology cataloging the Japanese Institute of Certified Public Accountants (JICPA) self-regulatory rules, audit standards, and association governance artifacts aligned to ISIC 69" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/jicpa-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegulatoryRule": "entityId",
  "AuditStandard": "entityId",
  "AssociationMember": "entityId",
  "ComplianceObligation": "entityId",
  "GovernanceBody": "entityId",
  "EnforcementRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-regulatory-rule": {
    "objectType": "RegulatoryRule",
    "primaryKey": "entityId"
  },
  "update-rule-status": {
    "objectType": "RegulatoryRule",
    "primaryKey": "entityId"
  },
  "record-enforcement-action": {
    "objectType": "EnforcementRecord",
    "primaryKey": "entityId"
  },
  "activate-member-membership": {
    "objectType": "AssociationMember",
    "primaryKey": "entityId"
  },
  "review-compliance-obligation": {
    "objectType": "ComplianceObligation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
