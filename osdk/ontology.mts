import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objRegulatoryRule = defineObject({
  apiName: "RegulatoryRule",
  displayName: "Regulatory Rule",
  pluralDisplayName: "Regulatory Rules",
  description: "A self-regulatory rule or guideline issued by JICPA governing member conduct, audit practice, or professional standards.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    ruleTitle: str(),
    ruleTitleRomaji: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isCurrentlyEffective: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditStandard = defineObject({
  apiName: "AuditStandard",
  displayName: "Audit Standard",
  pluralDisplayName: "Audit Standards",
  description: "An audit standard or assurance standard published by JICPA for certified public accountants performing audits.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    standardCode: str(),
    standardTitle: str(),
    standardTitleRomaji: str(),
    issuanceDate: ts(),
    scopeDescription: str(),
    isMandatory: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssociationMember = defineObject({
  apiName: "AssociationMember",
  displayName: "Association Member",
  pluralDisplayName: "Association Members",
  description: "A member entity of JICPA, including individual certified public accountants and corporate audit firms.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberName: str(),
    memberNameRomaji: str(),
    membershipType: str(),
    registrationDate: ts(),
    isActive: bool(),
    prefectureCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceObligation = defineObject({
  apiName: "ComplianceObligation",
  displayName: "Compliance Obligation",
  pluralDisplayName: "Compliance Obligations",
  description: "A specific compliance obligation derived from a regulatory rule that members must fulfill.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    obligationCode: str(),
    obligationDescription: str(),
    deadlineType: str(),
    severityLevel: int(),
    isEnforceable: bool(),
    lastReviewDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceBody = defineObject({
  apiName: "GovernanceBody",
  displayName: "Governance Body",
  pluralDisplayName: "Governance Bodys",
  description: "A governing or oversight body within JICPA responsible for rule-making, enforcement, or standards-setting.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bodyName: str(),
    bodyNameRomaji: str(),
    bodyType: str(),
    establishmentDate: ts(),
    memberCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEnforcementRecord = defineObject({
  apiName: "EnforcementRecord",
  displayName: "Enforcement Record",
  pluralDisplayName: "Enforcement Records",
  description: "A record of disciplinary or enforcement action taken by JICPA against a member for rule non-compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    caseNumber: str(),
    violationType: str(),
    sanctionType: str(),
    decisionDate: ts(),
    isAppealable: bool(),
    appealStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRuleGovernsObligation = defineLink({
  apiName: "ruleGovernsObligation",
  one: {
    object: objRegulatoryRule,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "governingRule",
      displayName: "governingRule",
      pluralDisplayName: "governingRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStandardReferencedByRule = defineLink({
  apiName: "standardReferencedByRule",
  one: {
    object: objAuditStandard,
    metadata: {
      apiName: "referencingRules",
      displayName: "referencingRules",
      pluralDisplayName: "referencingRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryRule,
    metadata: {
      apiName: "referencedStandard",
      displayName: "referencedStandard",
      pluralDisplayName: "referencedStandard",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberSubjectToObligation = defineLink({
  apiName: "memberSubjectToObligation",
  one: {
    object: objAssociationMember,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "subjectMember",
      displayName: "subjectMember",
      pluralDisplayName: "subjectMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceBodyIssuesStandard = defineLink({
  apiName: "governanceBodyIssuesStandard",
  one: {
    object: objGovernanceBody,
    metadata: {
      apiName: "issuedStandards",
      displayName: "issuedStandards",
      pluralDisplayName: "issuedStandards",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditStandard,
    metadata: {
      apiName: "issuingBody",
      displayName: "issuingBody",
      pluralDisplayName: "issuingBody",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEnforcementAgainstMember = defineLink({
  apiName: "enforcementAgainstMember",
  one: {
    object: objEnforcementRecord,
    metadata: {
      apiName: "affectedMembers",
      displayName: "affectedMembers",
      pluralDisplayName: "affectedMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssociationMember,
    metadata: {
      apiName: "enforcementRecord",
      displayName: "enforcementRecord",
      pluralDisplayName: "enforcementRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterRegulatoryRule = defineCreateObjectAction({
  objectType: objRegulatoryRule,
  apiName: "register-regulatory-rule",
  displayName: "Register Regulatory Rule",
  description: "Register a new JICPA self-regulatory rule into the catalog with metadata including rule code, effective date, and ISIC alignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    ruleTitle: reqStr(),
    ruleTitleRomaji: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateRuleStatus = defineCreateObjectAction({
  objectType: objRegulatoryRule,
  apiName: "update-rule-status",
  displayName: "Update Rule Status",
  description: "Update the effective status of a regulatory rule to reflect whether it is currently in force or has been superseded.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    ruleTitle: reqStr(),
    ruleTitleRomaji: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordEnforcementAction = defineCreateObjectAction({
  objectType: objEnforcementRecord,
  apiName: "record-enforcement-action",
  displayName: "Record Enforcement Action",
  description: "Log a disciplinary or enforcement action taken by JICPA against a member entity, including violation type and sanction details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    caseNumber: reqStr(),
    violationType: reqStr(),
    sanctionType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateMemberMembership = defineCreateObjectAction({
  objectType: objAssociationMember,
  apiName: "activate-member-membership",
  displayName: "Activate Member Membership",
  description: "Set a member entity's membership status to active, confirming registration and current standing within JICPA.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberName: reqStr(),
    memberNameRomaji: reqStr(),
    membershipType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReviewComplianceObligation = defineCreateObjectAction({
  objectType: objComplianceObligation,
  apiName: "review-compliance-obligation",
  displayName: "Review Compliance Obligation",
  description: "Record a compliance review against an obligation, updating the last review date and severity assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    obligationCode: reqStr(),
    obligationDescription: reqStr(),
    deadlineType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
