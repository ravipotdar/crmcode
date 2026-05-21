import { error, log, timeEnd } from "console";
import EventContext = Xrm.Events.EventContext;
import { progressIndicator, displayAlert, saveIfIsDirtyForm, displayAlertPromise, showAlert } from "./common";
import { INSPECT_MAX_BYTES } from "buffer";
import { off } from "process";


//#region Interfaces
interface Policy {
  hsl_policyid: string | null;
  er_accountexecutiveid: string | null;
  er_accountexecutivetype: string | null;
  er_agencyid: string | null;
  er_case_cov_id: string | null;
  er_departmentid: string | null;
  er_ncsrequestid: string | null;
  er_acct_num: string | null;
  er_insuredname: string | null;
  hsl_groupid: string | null;
  er_officeid: string | null;
}

interface Commission {
  er_CommissionsId: string;
  er_AgentId: string;
  er_AgentRole: number;
  er_AgentCovCommId: string;
  er_CommissionType: number;
  er_EffectiveDate: Date;
  er_ExpirationDate: Date;
  er_NonPay: boolean;
  er_IsPrimary: boolean;
}
//#endregion

//#region  Enum
enum DIVISION {
  EmersonRogers = 51,
  Mba = 52
}

enum ACCOUNT_TYPE {
  EmployerGroup = 4,
  Individual = 5,
  Medicare = 6
}

enum COMMISSION_TYPE {
  Pemp = 3
}

enum POLICY_STATUS {
  Active = 1
}
//endregion

//#region Constants

let FIELDS = {
  policy: {
    er_case_cov_id: 'er_case_cov_id',
    hsl_effectivedate: 'hsl_effectivedate',
    er_addpolicyinncs: 'er_addpolicyinncs',
    er_ncsrequestid: 'er_ncsrequestid',
    er_premiumpayment: 'er_premiumpayment',
    er_paymentfrequencyid: 'er_paymentfrequencyid',
    er_accountexecutiveid: 'er_accountexecutiveid',
    er_acct_num: 'er_acct_num',
    er_acq_type: 'er_acq_type',
    er_associationid: 'er_associationid',
    er_renewaldate: 'er_renewaldate',
    er_departmentgrouping: 'er_departmentgrouping',
    er_branch: 'er_branch',
    er_brokerid: 'er_brokerid',
    er_isstandardcommission: 'er_isstandardcommission',
    er_carrier_customer_id: 'er_carrier_customer_id',
    er_commissioncarrierid: 'er_commissioncarrierid',
    er_commissiontype: 'er_commissiontype',
    er_departmentid: 'er_departmentid',
    er_eligibleemployees: 'er_eligibleemployees',
    er_insurancecarrierid: 'er_insurancecarrierid',
    er_newbusinesseffectivedate: 'er_newbusinesseffectivedate',
    er_standardcommissiontypecode: 'er_standardcommissiontypecode',
    er_numenrolled: 'er_numenrolled',
    er_option: 'er_option',
    er_originationdate: 'er_originationdate',
    er_ren_mode: 'er_ren_mode',
    er_stateid: 'er_stateid',
    er_agencyid: 'er_agencyid',
    hsl_groupid: 'hsl_groupid',
    hsl_lineofbusinessid: 'hsl_lineofbusinessid',
    hsl_policynumber: 'hsl_policynumber',
    ownerid: 'ownerid',
    owningbusinessunit: 'owningbusinessunit',
    transactioncurrencyid: 'transactioncurrencyid',
    er_officeid: 'er_officeid',
    er_previouspolicyid: 'er_previouspolicyid',
    er_AccountExecutiveType: "_er_accountexecutiveid_value@Microsoft.Dynamics.CRM.lookuplogicalname",
    er_groupsizecode: 'er_groupsizecode',
    statecode: 'statecode',
    statuscode: 'statuscode'

  },
  commissions: {
    er_agentid: 'er_agentid',
    er_agentrole: 'er_agentrole',
    er_isprimary: 'er_isprimary',
    er_nonpay: 'er_nonpay',
    ownerid: 'ownerid',
    owneridtype: 'owneridtype',
    owningbusinessunit: 'owningbusinessunit',
    transactioncurrencyid: 'transactioncurrencyid',
    er_policyid: 'er_policyid'
  }
}


const ENTITIES = {
  hsl_policy: 'hsl_policy',
  er_brokerofrecordrequest: 'er_brokerofrecordrequest',
  er_brokerofrecordrequests: 'er_brokerofrecordrequests',
  er_brokerofrecordrequestagent: 'er_brokerofrecordrequestagent',
  er_commissions: 'er_commissions',
  er_commissionses: 'er_commissionses',
  hsl_policies: 'hsl_policies',
  er_departments: 'er_departments',
  er_department: 'er_department',
  accounts: 'accounts',
  systemusers: 'systemusers',
  er_agents: 'er_agents',
  hsl_state: 'hsl_state',
  er_offices: 'er_offices',
  er_office: 'er_office',
  account: 'account',
  er_carrierlineofbusiness: 'er_carrierlineofbusiness',
  er_paymentfrequency: 'er_paymentfrequency',
  hsl_lineofbusiness: 'hsl_lineofbusiness'
}

const POLICYFIELDS = {
  hsl_PolicyId: "hsl_policyid",
  er_AccountExecutiveId: "_er_accountexecutiveid_value",
  er_AgencyId: "_er_agencyid_value",
  er_CaseCovId: "er_case_cov_id",
  er_DepartmentId: "_er_departmentid_value",
  er_NcsRequestId: "er_ncsrequestid",
  er_BrokerOfRecordRequestid: '_er_BrokerOfRecordRequestid_value',
  er_acct_num: "er_acct_num",
  er_insuredname: "er_insuredname",
  hsl_groupid: "_hsl_groupid_value",
  er_officeid: "_er_officeid_value",
  hsl_name: "hsl_name",
  hsl_policynumber: "hsl_policynumber"
} as const;


const COMMISSIONFIELDS = {
  er_CommissionsId: "er_commissionsid",
  er_AgentId: "_er_agentid_value",
  er_AgentRole: "er_agentrole",
  er_AgentCovCommId: "er_agent_cov_comm_id",
  er_CommissionType: "er_commissiontype",
  er_EffectiveDate: "er_effectivedate",
  er_ExpirationDate: "er_expirationdate",
  er_NonPay: "er_nonpay",
  er_IsPrimary: "er_isprimary",
  er_policyid_value: '_er_policyid_value'
} as const;


const BINDINGFIELDS = {
  er_PolicyId: "er_PolicyId@odata.bind",
  er_DepartmentId: "er_DepartmentId@odata.bind",
  er_AgencyId: "er_AgencyId@odata.bind",
  er_AccountExecutiveId: "er_AccountExecutiveId@odata.bind",
  er_CommissionId: "er_CommissionId@odata.bind",
  er_AgentId: "er_AgentId@odata.bind",
  er_BrokerOfRecordRequestId: "er_BrokerOfRecordRequestId@odata.bind",
  er_officeid: "er_officeid@odata.bind",
  er_groupid: "er_groupid@odata.bind",
  er_insuredname: "er_insuredname",
  er_acct_num: "er_acct_num"
}

const MESSAGES = {
  brokerMissing: `Broker's commission is missing on this policy.`,
  nonPrimaryCommissionTypeMissing: 'Commission Type is missing for Non Primary Commission(s).',
  agentMissingInBroker: `The COMET Agent is missing from Broker's commission on this policy.`,
  accountExecutiveMissing: `Account Executive's commission is missing on this policy.`,
  agentMissingInAE: `The COMET Agent is missing from the Account Executive's commission on this policy.`,
  brokerAndAEMissing: `Broker's commission and Account Executive's commission are missing on this policy.`,
  invalidLOBInsurance: `Insurance Carrier and Lines of Business are not listed in Carrier Lines of Business as Valid for Insurance.`,
  invalidLOBCommission: `Commission Carrier and Lines of Business are not listed in Carrier Lines of Business as Valid for Commission.`,
  cometAccountMissingNotification: 'Group/Individual is missing an Comet Account Number',
  formNotificationTypeInfo: 'INFO',
  ncsFormNotification: 'ncsFormNotification',
  cometAccountNotificationId: 'CometAccountNumberInfo',
  ncsSaveNotification: 'Policy will be sent to NCS once it is saved',
  ok: 'OK',
  sendToNCSTitle: 'Send Policy to NCS Validation',
  invalidStatusMessage: 'Staus Reason is not active. The policy will not be sent to NCS',
  ncsRequestIDExists: 'This policy is already in NCS under request# {requestid}',
  policyValidateProgress: 'Validating Policy...',
  createBrokerOfRecordRequestTitle: 'Create Broker Of Record Request',
  enableBORRequestButtonTitle: 'Enable BOR Request Button',
  updatePolicyWithBORRequestTitle: 'Update Policy With BOR Request',
  createBrokerOfRecordRequestAgentTitle: 'Create Broker Of Record Request Agent',
  createBORRequestInProgress: 'Creation of BOR Request is in Progress',
  agencyIdRequiredMessage: 'Agency (er_agencyid) required',
  departmentIdRequiredMessage: 'Department (er_departmentid) required',
  policyIdRequiredMessage: 'Policy (hsl_policyid) required',
  completeRequiredFields: 'All required fields must be completed before proceeding BOR Request.',
  processPolicyMergeTitle: 'Process Policy Merge',
  processPolicyMergeConfirmation: 'Are you sure you want to merge the selected policies?.  \n\nPrimary/Master Policy: {primarypolicyno}\nSecondary Policy: {secondarypolicyno}',
  processPolicyMergeInProgress: 'Please wait. Policy Merge is in process.',
  processPolicyMergeApi: 'er_MergePolicy',
  processPolicyMergeSelectTwoAlert: 'Please select exactly two Policy rows to proceed.',
  processPolicyMergeSelectOneCometIdAlert: 'Only one record can have a Comet Coverage Id (er_case_cov_id). It is acceptable if neither record has a Comet Coverage Id.',
  processPolicyMergeSuccess: 'Policy merge completed successfully.',
  processPolicyMergeNotes: 'If you need to switch the Master and Secondary, change the sort order of the view and then re-select for merge.',
  processPolicyMergeFailure: 'Failed to processed Policy Merge. Please try again.\n\n Error: {errormessage}',
  cometAccNumberMissing: 'Comet Account is Missing.  Do you want to search or create one now?',
  cometAccNumberTitle: 'Comet Account Number',
  policyGroupMissing: 'Policy is missing Group.',
  groupAccountTypeMissing: "Group/Individual doesn't have account type.",
  groupInvalidAccountType: `Group/Individual account type should be either Employer Group, Individual or Medicare.`,
  stateEmpty: 'Group/Individual state cannot be empty.',
  zipCodeEmpty: 'Group/Individual Zip Code cannot be empty.',
  employerGroupNameEempty: 'Employer Group Name cannot be empty on Group/Individual.',
  primaryContactNameEmpty: 'Primary Contact First Name and Last Name cannot be blank on Group/Individual.',
  divisionEmpty: 'Policy division cannot be empty.',
  paymentFrequencyEmpty: 'Payment Frequency cannot be empty.',
  renModeIdMissing: `Payment Frequency of {frequencyName} is missing the NCS/Comet ren_mode_id.`,
  premiumPaymentEmpty: `Premium Payment cannot be null.`,
  acquisitionEmpty: 'Acquisition Type cannot be empty.',
  departmentEmpty: 'Department(with department type) cannot be empty.',
  officeEmpty: 'Office cannot be empty.',
  policyStateEmpty: 'State cannot be empty.',
  stateAbrEmpty: 'State abbreviation cannot be empty.',
  lobEmpty: 'Line of Business is missing.',
  lobInsTypeMissing: `The '{lob}' line of business is not valid for NCS/Comet.`,
  commissionCarrierEmpty: 'Commission Carrier(with carrier comet id) cannot be empty.',
  insuranceCarrierEmpty: 'Insurance Carrier(with carrier comet id) cannot be empty.',
  commissionTypeEmpty: 'Commission Type cannot be empty.',
  eligibleEmpNumberEmpty: 'Number of Eligible Employees cannot be empty.',
  enrolledNumberEmpty: 'Number of Enrolled cannot be empty.',
  policyNumberEpty: 'Policy Number cannot be empty.',
  newBusinessEffDateEmpty: 'New Business Effective Date cannot be empty.',
  originationDateEmpty: 'Origination Date cannot be empty.',
  renewalDateEmpty: 'Renewal Date cannot be empty.',
  departmentGroupingEmpty: 'Department Grouping cannot be empty.',
  standardCommissionEmpty: 'Is Standard Commission cannot be empty.',
  standardCommissionTypeEmpty: 'Standard Commission Type cannot be empty.',
  previousCometIdEmpty: 'Previous policy comet coverage id cannot be empty.',
  policyEffectiveDateEmpty: 'Effective Date cannot be empty.',
  associationEmpty: 'Association(with Association Comet ID) cannot be empty.',
  policyCometAccEmpty: 'Policy comet account number cannot be empty',

}

//#endregion

//#region Config
const CONFIG = {
  NnonPrimaryComissions: `<fetch>
                      <entity name="er_commissions">
                        <attribute name="er_commissionsid" />
                        <filter>
                          <condition attribute="er_isprimary" operator="eq" value="0" />
                          <condition attribute="er_agent_cov_comm_id" operator="null" />
                          <condition attribute="statecode" operator="eq" value="0" />
                          <condition attribute="er_commissiontype" operator="null" />
                          <condition attribute="er_policyid" operator="eq" value="{policyid}" />
                        </filter>
                      </entity>
                    </fetch>`,
  BrokerAECommissionFetch: `<fetch>
                            <entity name="er_commissions">
                            <attribute name="er_commissionsid" />
                            <attribute name="er_name" />
                            <attribute name="er_agentrole" />
                            <attribute name="er_agentid" />
                            <filter>
                            <condition attribute="er_isprimary" operator="eq" value="1" />
                            <condition attribute="er_policyid" operator="eq" value="{policyid}" />
                            <condition attribute="er_agentrole" operator="in">
                                <value>1</value>
                                <value>2</value>
                            </condition>
                            </filter>
                        </entity>
                        </fetch>`,
  policyGroupFetch: `<fetch>
                    <entity name="account">
                      <attribute name="address1_postalcode" />
                      <attribute name="er_accounttypechoice" />
                      <attribute name="er_acct_num" />
                      <attribute name="er_employergroupname" />
                      <attribute name="hsl_stateid" />
                      <attribute name="name" />
                      <attribute name="primarycontactid" />
                      <filter>
                        <condition attribute="accountid" operator="eq" value="{accountid}" />
                      </filter>
                      <link-entity name="hsl_state" from="hsl_stateid" to="hsl_stateid" link-type="outer" alias="ac_st">
                        <attribute name="hsl_abbreviation" />
                      </link-entity>
                      <link-entity name="contact" from="contactid" to="primarycontactid" link-type="outer" alias="ac_con">
                        <attribute name="firstname" />
                        <attribute name="lastname" />
                      </link-entity>
                    </entity>
                  </fetch>`
}

//#region functions
export function SameAgentSameCarrier(formContext) {
  let includePolicyColumns = new Set([FIELDS.policy.er_accountexecutiveid, FIELDS.policy.er_acct_num, FIELDS.policy.er_associationid,
  FIELDS.policy.er_branch, FIELDS.policy.er_brokerid, FIELDS.policy.er_commissiontype, FIELDS.policy.er_carrier_customer_id, FIELDS.policy.er_commissioncarrierid,
  FIELDS.policy.er_departmentid, FIELDS.policy.er_eligibleemployees, FIELDS.policy.er_insurancecarrierid,
  FIELDS.policy.er_newbusinesseffectivedate, FIELDS.policy.er_numenrolled, FIELDS.policy.er_option, FIELDS.policy.er_originationdate, FIELDS.policy.er_ren_mode, FIELDS.policy.er_stateid,
  FIELDS.policy.hsl_groupid, FIELDS.policy.hsl_lineofbusinessid, FIELDS.policy.er_agencyid,
  FIELDS.policy.hsl_policynumber, FIELDS.policy.ownerid, FIELDS.policy.owningbusinessunit, FIELDS.policy.transactioncurrencyid, FIELDS.policy.er_officeid,
  FIELDS.policy.er_previouspolicyid, FIELDS.policy.er_groupsizecode
  ]);

  let includeCommissionsColumn = new Set([FIELDS.commissions.er_agentid, FIELDS.commissions.er_agentrole, FIELDS.commissions.er_isprimary, FIELDS.commissions.er_nonpay,
  FIELDS.commissions.ownerid, FIELDS.commissions.owneridtype, FIELDS.commissions.owningbusinessunit, FIELDS.commissions.transactioncurrencyid,
  FIELDS.commissions.er_policyid
  ]);

  clonePolicy(formContext, includePolicyColumns, includeCommissionsColumn);

}
export function SameAgentNewCarrier(formContext) {
  let includePolicyColumns = new Set([FIELDS.policy.er_accountexecutiveid, FIELDS.policy.er_acct_num, FIELDS.policy.er_associationid,
  FIELDS.policy.er_branch, FIELDS.policy.er_brokerid, FIELDS.policy.er_commissiontype, FIELDS.policy.er_departmentid, FIELDS.policy.er_eligibleemployees,
  FIELDS.policy.er_newbusinesseffectivedate, FIELDS.policy.er_numenrolled, FIELDS.policy.er_option, FIELDS.policy.er_ren_mode, FIELDS.policy.er_stateid,
  FIELDS.policy.hsl_groupid, FIELDS.policy.hsl_lineofbusinessid, FIELDS.policy.er_agencyid,
  FIELDS.policy.hsl_policynumber, FIELDS.policy.ownerid, FIELDS.policy.owningbusinessunit, FIELDS.policy.transactioncurrencyid, FIELDS.policy.er_officeid,
  FIELDS.policy.er_previouspolicyid, FIELDS.policy.er_groupsizecode
  ]);

  let includeCommissionsColumn = new Set([FIELDS.commissions.er_agentid, FIELDS.commissions.er_agentrole, FIELDS.commissions.er_isprimary, FIELDS.commissions.er_nonpay,
  FIELDS.commissions.ownerid, FIELDS.commissions.owneridtype, FIELDS.commissions.owningbusinessunit, FIELDS.commissions.transactioncurrencyid,
  FIELDS.commissions.er_policyid
  ]);

  clonePolicy(formContext, includePolicyColumns, includeCommissionsColumn);

}

export function NewAgentNewCarrier(formContext) {
  let includePolicyColumns = new Set([FIELDS.policy.er_acct_num, FIELDS.policy.er_associationid,
  FIELDS.policy.er_branch, FIELDS.policy.er_commissiontype, FIELDS.policy.er_departmentid, FIELDS.policy.er_eligibleemployees,
  FIELDS.policy.er_newbusinesseffectivedate, FIELDS.policy.er_numenrolled, FIELDS.policy.er_option, FIELDS.policy.er_ren_mode, FIELDS.policy.er_stateid,
  FIELDS.policy.hsl_groupid, FIELDS.policy.hsl_lineofbusinessid,
  FIELDS.policy.hsl_policynumber, FIELDS.policy.ownerid, FIELDS.policy.owningbusinessunit, FIELDS.policy.transactioncurrencyid, FIELDS.policy.er_officeid,
  FIELDS.policy.er_previouspolicyid, FIELDS.policy.er_groupsizecode
  ]);

  //@ts-ignore
  Hsl.Cloning.cloneTree({
    target: { entityType: formContext.data.entity.getEntityName(), id: formContext.data.entity.getId() },
    //showCrudStatsOnFinish: true, // useful during development

    onCloneCreating: {
      hsl_policy: function (ctx) {
        const previousPolicyRef = {
          id: ctx.sourceRecord.id,
          entityType: ctx.sourceRecord.entityType
          //name:ctx.sourceRecord.hsl_name
        }
        ctx.cloneRecord.er_previouspolicyid = previousPolicyRef;
        let clone = ctx.cloneRecord;
        Object.keys(clone).forEach(function (attr) {
          if (attr != 'entityType' && attr != 'id') {
            if (!includePolicyColumns.has(attr)) delete clone[attr];
          }
        });
      },

    },
    onSuccess: function (ctx) {
      // If the clone was successful, disable the default dialog and 
      // open the cloned record in a new window.
      if (ctx.success && ctx.primaryClone) {
        ctx.disableDefaultDialog();
        formContext.data.entity.save();
        let entityFormOptions = {};
        entityFormOptions["entityName"] = ctx.primaryClone.entityType;
        entityFormOptions["entityId"] = ctx.primaryClone.id
        entityFormOptions["openInNewWindow"] = false;
        Xrm.Navigation.openForm(entityFormOptions);
      }
    }
  });
}

function clonePolicy(formContext, includePolicyColumns, includeCommissionsColumn) {
  //@ts-ignore
  Hsl.Cloning.cloneTree({
    target: { entityType: formContext.data.entity.getEntityName(), id: formContext.data.entity.getId() },
    children: [
      {
        entity: "er_commissions", parentLookup: FIELDS.commissions.er_policyid,
      }

    ],
    //showCrudStatsOnFinish: true, // useful during development

    onCloneCreating: {
      hsl_policy: function (ctx) {
        const previousPolicyRef = {
          id: ctx.sourceRecord.id,
          entityType: ctx.sourceRecord.entityType
        }
        ctx.cloneRecord.er_previouspolicyid = previousPolicyRef;

        let clone = ctx.cloneRecord;
        Object.keys(clone).forEach(function (attr) {
          if (attr != 'entityType' && attr != 'id') {
            if (!includePolicyColumns.has(attr)) delete clone[attr];
          }
        });
      },
      er_commissions: function (ctx) {
        const nameAttr = ctx.entityMetadata.PrimaryNameAttribute;
        ctx.cloneRecord[nameAttr] = "Clone - " + ctx.cloneRecord[nameAttr];

        let clone = ctx.cloneRecord;
        Object.keys(clone).forEach(function (attr) {
          if (attr != 'entityType' && attr != 'id') {
            if (!includeCommissionsColumn.has(attr)) delete clone[attr];
          }
        });
      },
    },
    onSuccess: function (ctx) {
      // If the clone was successful, disable the default dialog and 
      // open the cloned record in a new window.
      if (ctx.success && ctx.primaryClone) {
        ctx.disableDefaultDialog();
        formContext.data.entity.save();
        let entityFormOptions = {};
        entityFormOptions["entityName"] = ctx.primaryClone.entityType;
        entityFormOptions["entityId"] = ctx.primaryClone.id
        entityFormOptions["openInNewWindow"] = false;
        Xrm.Navigation.openForm(entityFormOptions);
      }
    }
  });

}

export async function createBORRequestAndAgent(formContext) {
  try {
    const isValid = formContext.data.entity.isValid();
    // verify the all the required fields are completed.
    if (isValid) {
      const isSaved = await saveIfIsDirtyForm(formContext);
      if (isSaved) {
        const policyId = formContext.data.entity.getId().replace(/[{}]/g, "") || null;
        const policySelectQuery = Object.values(POLICYFIELDS).join(",");
        progressIndicator(true, MESSAGES.createBORRequestInProgress);

        await Xrm.WebApi.retrieveRecord(ENTITIES.hsl_policy, policyId, `?$select=${policySelectQuery}`).then(
          async (result) => {

            const policy: Policy = {
              hsl_policyid: policyId,
              er_accountexecutiveid: result[POLICYFIELDS.er_AccountExecutiveId] || null,
              er_accountexecutivetype: result[FIELDS.policy.er_AccountExecutiveType] || null,
              er_agencyid: result[POLICYFIELDS.er_AgencyId] || null,
              er_case_cov_id: result[POLICYFIELDS.er_CaseCovId] || null,
              er_departmentid: result[POLICYFIELDS.er_DepartmentId] || null,
              er_ncsrequestid: result[POLICYFIELDS.er_NcsRequestId] || null,
              er_acct_num: result[POLICYFIELDS.er_acct_num] || null,
              er_insuredname: result[POLICYFIELDS.er_insuredname] || null,
              hsl_groupid: result[POLICYFIELDS.hsl_groupid] || null,
              er_officeid: result[POLICYFIELDS.er_officeid] || null
            };

            const errors = validatePolicyFields(policy);

            if (errors.length > 0) {
              progressIndicator(false, '');
              displayAlert(MESSAGES.createBrokerOfRecordRequestTitle, errors.join('\n'), MESSAGES.ok);
            }
            else {
              await createBrokerOfRecordRequest(policy);
              progressIndicator(false, '');
            }
          },
          (error) => {
            progressIndicator(false, '');
            displayAlert(MESSAGES.createBrokerOfRecordRequestTitle, error.message, MESSAGES.ok);
          }
        );
      }
    }
    else {
      displayAlert(MESSAGES.createBrokerOfRecordRequestTitle, MESSAGES.completeRequiredFields, MESSAGES.ok);
    }

  } catch (error) {
    progressIndicator(false, '');
    displayAlert(MESSAGES.createBrokerOfRecordRequestTitle, error.message, MESSAGES.ok);
  }
}

function validatePolicyFields(policy: Policy): string[] {
  const missingFields: string[] = [];

  if (!policy.er_agencyid) missingFields.push(MESSAGES.agencyIdRequiredMessage);
  if (!policy.er_departmentid) missingFields.push(MESSAGES.departmentIdRequiredMessage);
  if (!policy.hsl_policyid) missingFields.push(MESSAGES.policyIdRequiredMessage);

  return missingFields;
}

async function createBrokerOfRecordRequest(policy: Policy) {

  let record = {};

  record[BINDINGFIELDS.er_PolicyId] = `/${ENTITIES.hsl_policies}(${policy.hsl_policyid})`;
  record[BINDINGFIELDS.er_DepartmentId] = `/${ENTITIES.er_departments}(${policy.er_departmentid})`;
  record[BINDINGFIELDS.er_AgencyId] = `/${ENTITIES.accounts}(${policy.er_agencyid})`;
  if (policy.er_officeid) {
    record[BINDINGFIELDS.er_officeid] = `/${ENTITIES.er_offices}(${policy.er_officeid})`;
  }
  if (policy.hsl_groupid) {
    record[BINDINGFIELDS.er_groupid] = `/${ENTITIES.accounts}(${policy.hsl_groupid})`;
  }
  record[BINDINGFIELDS.er_insuredname] = policy.er_insuredname;
  record[BINDINGFIELDS.er_acct_num] = policy.er_acct_num;
  if (policy.er_accountexecutiveid)
    record[BINDINGFIELDS.er_AccountExecutiveId] = `/${ENTITIES.systemusers}(${policy.er_accountexecutiveid})`;

  await Xrm.WebApi.createRecord(ENTITIES.er_brokerofrecordrequest, record).then(
    async (result) => {

      const brokerOfRecordRequestId = result.id;

      await UpdatePolicyWithBORRequest(policy.hsl_policyid, brokerOfRecordRequestId);

      const entityFormOptions = {
        entityName: ENTITIES.er_brokerofrecordrequest,
        entityId: brokerOfRecordRequestId
      };

      await Xrm.Navigation.openForm(entityFormOptions);

    },
    (error) => {
      displayAlert(MESSAGES.createBrokerOfRecordRequestTitle, error.message, MESSAGES.ok);
    }
  );
}


async function getCommissionForPolicy(policyId: string): Promise<Commission[]> {

  const commissionSelectFields = Object.values(COMMISSIONFIELDS).join(",");

  const result = await Xrm.WebApi.retrieveMultipleRecords(ENTITIES.er_commissions, `?$select=${commissionSelectFields} &$filter= ${COMMISSIONFIELDS.er_policyid_value} eq  ${policyId}`);

  let commissions: Commission[] = [];

  for (let commission of result.entities) {
    commissions.push({
      er_CommissionsId: commission[COMMISSIONFIELDS.er_CommissionsId],
      er_AgentId: commission[COMMISSIONFIELDS.er_AgentId],
      er_AgentRole: commission[COMMISSIONFIELDS.er_AgentRole],
      er_AgentCovCommId: commission[COMMISSIONFIELDS.er_AgentCovCommId],
      er_CommissionType: commission[COMMISSIONFIELDS.er_CommissionType],
      er_EffectiveDate: new Date(commission[COMMISSIONFIELDS.er_EffectiveDate]),
      er_ExpirationDate: new Date(commission[COMMISSIONFIELDS.er_ExpirationDate]),
      er_NonPay: commission[COMMISSIONFIELDS.er_NonPay],
      er_IsPrimary: commission[COMMISSIONFIELDS.er_IsPrimary]
    });
  }
  return commissions;

}

async function UpdatePolicyWithBORRequest(policyId: string, borRequestid: string): Promise<void> {

  let record = {};
  record[BINDINGFIELDS.er_BrokerOfRecordRequestId] = `/${ENTITIES.er_brokerofrecordrequests}(${borRequestid})`;

  await Xrm.WebApi.updateRecord(ENTITIES.hsl_policy, policyId, record).then(
    (result) => {
      console.log(result.id);
    },
    (error) => {
      displayAlert(MESSAGES.updatePolicyWithBORRequestTitle, error.message, MESSAGES.ok);
    }
  );
}

export async function EnableBORRequestButton(formContext): Promise<boolean> {

  try {

    let shouldEnableButton = false;

    if (formContext.ui.getFormType() == 2) {

      const policyId = formContext.data.entity.getId().replace(/[{}]/g, "") || null;

      await Xrm.WebApi.retrieveRecord(ENTITIES.hsl_policy, policyId, `?$select=${POLICYFIELDS.hsl_PolicyId},${POLICYFIELDS.er_BrokerOfRecordRequestid},${POLICYFIELDS.er_CaseCovId}`).then(
        async (result) => {
          const brokerOfRecordRequestid = result[POLICYFIELDS.er_BrokerOfRecordRequestid];
          const caseCovId = result[POLICYFIELDS.er_CaseCovId];

          if (!brokerOfRecordRequestid && caseCovId !== null)
            shouldEnableButton = true;

        },
        (error) => {
          displayAlert(MESSAGES.enableBORRequestButtonTitle, error.message, MESSAGES.ok);
        }
      );
    }

    return shouldEnableButton;

  } catch (error) {
    displayAlert(MESSAGES.enableBORRequestButtonTitle, error.message, MESSAGES.ok);
  }
}

export async function EnableRewriteButton(formContext): Promise<boolean> {

  try {

    let shouldEnableButton = false;

    if (formContext.ui.getFormType() == 2) {

      const policyId = formContext.data.entity.getId().replace(/[{}]/g, "") || null;

      await Xrm.WebApi.retrieveRecord(ENTITIES.hsl_policy, policyId, `?$select=${POLICYFIELDS.hsl_PolicyId},${POLICYFIELDS.er_CaseCovId}`).then(
        async (result) => {
          const caseCovId = result[POLICYFIELDS.er_CaseCovId];

          if (caseCovId !== null)
            shouldEnableButton = true;
        },
        (error) => {
          displayAlert(MESSAGES.enableBORRequestButtonTitle, error.message, MESSAGES.ok);
        }
      );
    }

    return shouldEnableButton;

  } catch (error) {
    displayAlert(MESSAGES.enableBORRequestButtonTitle, error.message, MESSAGES.ok);
  }
}

export async function processPolicyMerge(formContext: any, selectedControlAllItemIds: string[]) {
  const validationResult: any = await validatePolicyMerge(formContext, selectedControlAllItemIds);
  if (validationResult.errorMessages?.length > 0) {
    displayAlert(MESSAGES.processPolicyMergeTitle, validationResult.errorMessages[0], MESSAGES.ok);
  }
  else if (validationResult.firstPolicy && validationResult.secondPolicy) {
    let primaryPolicy: any = null;
    let secondaryPolicy: any = null;
    if (!validationResult.firstPolicy.er_case_cov_id && !validationResult.secondPolicy.er_case_cov_id) {
      primaryPolicy = validationResult.firstPolicy;
      secondaryPolicy = validationResult.secondPolicy;
    }
    else if (validationResult.firstPolicy.er_case_cov_id) {
      primaryPolicy = validationResult.firstPolicy;
      secondaryPolicy = validationResult.secondPolicy;
    }
    else if (validationResult.secondPolicy.er_case_cov_id) {
      primaryPolicy = validationResult.secondPolicy;
      secondaryPolicy = validationResult.firstPolicy;
    }

    let message = MESSAGES.processPolicyMergeConfirmation.replace('{primarypolicyno}', primaryPolicy.hsl_policynumber).replace('{secondarypolicyno}', secondaryPolicy.hsl_policynumber);
    if (!primaryPolicy.er_case_cov_id && !secondaryPolicy.er_case_cov_id) {
      message += `\n\n ${MESSAGES.processPolicyMergeNotes}`
    }
    const confimStatus = await displayAlertPromise(MESSAGES.processPolicyMergeTitle, message, MESSAGES.ok)
    if (confimStatus.confirmed) {
      await executePolicyMerge(formContext, primaryPolicy.hsl_policyid, secondaryPolicy.hsl_policyid);
    }
  }
}


export async function executePolicyMerge(formContext: any, primaryPolicyId: string, secondaryPolicyId: string) {
  try {

    progressIndicator(true, MESSAGES.processPolicyMergeInProgress);
    var request = {
      getMetadata: function () {
        return {
          boundParameter: null,
          parameterTypes: {
            "PrimaryPolicyId": {
              typeName: "Edm.String",
              structuralProperty: 1
            },
            "SecondaryPolicyId": {
              typeName: "Edm.String",
              structuralProperty: 1
            }
          },
          operationType: 0, // 0 = Action, 1 = Function
          operationName: MESSAGES.processPolicyMergeApi
        };
      },
      PrimaryPolicyId: primaryPolicyId,
      SecondaryPolicyId: secondaryPolicyId
    };

    // Execute the request
    await Xrm.WebApi.online.execute(request).then(
      function success(response) {
        if (response.ok) {
          response.json().then(function (data) {
            console.log("Success:", data);
            progressIndicator(false, '');
            displayAlert(MESSAGES.processPolicyMergeTitle, MESSAGES.processPolicyMergeSuccess, MESSAGES.ok);
            if (formContext && formContext.refresh) {
              formContext.refresh();
            }
          });
        } else {
          console.error(MESSAGES.processPolicyMergeFailure.replace('{errormessage}', response.statusText), response.statusText);
          progressIndicator(false, '');
          displayAlert(MESSAGES.processPolicyMergeTitle, MESSAGES.processPolicyMergeFailure.replace('{errormessage}', response.statusText), MESSAGES.ok);
        }
      },
      function (error) {
        console.error(MESSAGES.processPolicyMergeFailure.replace('{errormessage}', error.message));
        progressIndicator(false, '');
        displayAlert(MESSAGES.processPolicyMergeTitle, MESSAGES.processPolicyMergeFailure.replace('{errormessage}', error.message), MESSAGES.ok);

      }
    );
  } catch (e) {
    console.error("Unexpected error:", e);
    progressIndicator(false, '');
    displayAlert(MESSAGES.processPolicyMergeTitle, MESSAGES.processPolicyMergeFailure.replace('{errormessage}', e.message), MESSAGES.ok);
  }
}

export async function validatePolicyMerge(formContext: any, selectedControlAllItemIds: string[]): Promise<any> {
  let validationResult: any = {};
  let errorMessages: string[] = [];
  if (selectedControlAllItemIds?.length != 2) {
    errorMessages.push(MESSAGES.processPolicyMergeSelectTwoAlert);
  }
  if (selectedControlAllItemIds?.length == 2) {
    let firstPolicy: any = await getPolicyDetails(formContext, selectedControlAllItemIds[0]);
    let secondPolicy: any = await getPolicyDetails(formContext, selectedControlAllItemIds[1]);
    validationResult.firstPolicy = firstPolicy;
    validationResult.secondPolicy = secondPolicy;
    if (firstPolicy.er_case_cov_id && secondPolicy.er_case_cov_id) {
      errorMessages.push(MESSAGES.processPolicyMergeSelectOneCometIdAlert);
    }
  }
  validationResult.errorMessages = errorMessages;
  return validationResult;
}

export async function getPolicyDetails(formContext: any, policyId: string) {
  let policy: any = {};
  await Xrm.WebApi.retrieveRecord(ENTITIES.hsl_policy, policyId, `?$select=${POLICYFIELDS.hsl_PolicyId},${POLICYFIELDS.er_CaseCovId},${POLICYFIELDS.hsl_name},${POLICYFIELDS.hsl_policynumber}`).then(
    async (result) => {
      policy = {
        hsl_policyid: policyId,
        er_case_cov_id: result[POLICYFIELDS.er_CaseCovId] || null,
        hsl_name: result[POLICYFIELDS.hsl_name] || null,
        hsl_policynumber: result[POLICYFIELDS.hsl_policynumber] || null,
      };
    },
    (error) => {
      displayAlert(MESSAGES.processPolicyMergeTitle, `Retrieve First Policy Error:${error.message}`, MESSAGES.ok);
    }
  );
  return policy;
}

export function onSendToNCSClicked(context: EventContext) {
  const ncsHandler = new SendPolicyToNCSHandler(context);
  ncsHandler.validateSendPolicyToNCS();

}

export function EnableSendToNCS(formContext) {

  const status = formContext.getAttribute(FIELDS.policy.statecode)?.getValue();
  const ncsReqId = formContext.getAttribute(FIELDS.policy.er_ncsrequestid)?.getValue();
  const case_cov_id = formContext.getAttribute(FIELDS.policy.er_case_cov_id)?.getValue();

  if (ncsReqId == null && case_cov_id == null && status == 0) {
    return true;
  }
  else {
    return false;
  }

}
//#endregion

class SendPolicyToNCSHandler {
  private formContext;
  constructor(formContext: Xrm.Events.EventContext) {
    this.formContext = formContext
  }

  public validateSendPolicyToNCS() {

    const prevPolicy = this.formContext.getAttribute(FIELDS.policy.er_previouspolicyid).getValue();
    if (prevPolicy) {
      this.validateRewritePolicy();
    }
    else {
      this.validateNewPolicy()
    }
  }

  private async validateNewPolicy() {
    try {
      progressIndicator(true, MESSAGES.policyValidateProgress);
      var group = this.formContext.getAttribute(FIELDS.policy.hsl_groupid)?.getValue();
      var branch = this.formContext.getAttribute(FIELDS.policy.er_branch)?.getValue();
      const requestId = this.formContext.getAttribute(FIELDS.policy.er_ncsrequestid).getValue();
      let accountNumber: string


      if (this.isInvalidPolicyStatus()) {
        progressIndicator(false, '');
        displayAlert(MESSAGES.sendToNCSTitle, MESSAGES.invalidStatusMessage, MESSAGES.ok);
      }
      else if (requestId) {
        progressIndicator(false, '');
        const message = MESSAGES.ncsRequestIDExists.replace('{requestid}', requestId);
        displayAlert(MESSAGES.sendToNCSTitle, message, MESSAGES.ok);
      }
      else {
        accountNumber = await this.getCometAccountNumber();
        if (!accountNumber && branch == DIVISION.EmersonRogers) {
          progressIndicator(false, '');
          const response = await displayAlertPromise(MESSAGES.cometAccNumberTitle, MESSAGES.cometAccNumberMissing, MESSAGES.ok);
          if (response.confirmed)
            this.formContext.ui.tabs.get("tab_search").setFocus();
          else
            this.formContext.ui.setFormNotification(MESSAGES.cometAccountMissingNotification, MESSAGES.formNotificationTypeInfo, MESSAGES.cometAccountNotificationId);
        }
        else {

          let errors: string[];
          const [commissionErrors, carrierErrors, relatedErrors] = await Promise.all([
            this.validateCommissionsForNCSRequest(),
            this.validateCarriers(),
            this.validateNewPolicyRelatedFields(accountNumber)
          ]);

          const policyErrors: string[] = this.validateNewPolicyFields();

          errors = [...commissionErrors, ...carrierErrors, ...policyErrors, ...relatedErrors]

          if (errors.length > 0) {
            displayAlert(MESSAGES.sendToNCSTitle, errors.join('\n'), MESSAGES.ok);
          }
          else {
            this.formContext.getAttribute(FIELDS.policy.er_addpolicyinncs).setValue(true);
            this.formContext.ui.setFormNotification(MESSAGES.ncsSaveNotification, MESSAGES.formNotificationTypeInfo, MESSAGES.ncsFormNotification)
          }
        }
      }
    }
    catch (error) {
      console.log(error);
    }
    finally {
      progressIndicator(false, '');
    }
  }

  private async validateRewritePolicy() {
    try {
      progressIndicator(true, MESSAGES.policyValidateProgress);
      const requestId = this.formContext.getAttribute(FIELDS.policy.er_ncsrequestid).getValue();
      let accountNumber: string

      if (this.isInvalidPolicyStatus()) {
        progressIndicator(false, '');
        displayAlert(MESSAGES.sendToNCSTitle, MESSAGES.invalidStatusMessage, MESSAGES.ok);
      }
      else if (requestId) {
        progressIndicator(false, '');
        const message = MESSAGES.ncsRequestIDExists.replace('{requestid}', requestId);
        displayAlert(MESSAGES.sendToNCSTitle, message, MESSAGES.ok);
      }
      else {

        let errors: string[];

        const [commissionErrors, carrierErrors, relatedErrors] = await Promise.all(
          [this.validateCommissionsForNCSRequest(),
          this.validateCarriers(),
          this.validateRewritePolicyRelatedFields()]);

        const policyErrors: string[] = this.validateRewritePolicyFields();


        errors = [...commissionErrors, ...carrierErrors, ...policyErrors, ...relatedErrors]

        if (errors.length > 0) {
          displayAlert(MESSAGES.sendToNCSTitle, errors.join('\n'), MESSAGES.ok);
        }
        else {
          this.formContext.getAttribute(FIELDS.policy.er_addpolicyinncs).setValue(true);
          this.formContext.ui.setFormNotification(MESSAGES.ncsSaveNotification, MESSAGES.formNotificationTypeInfo, MESSAGES.ncsFormNotification)
        }

      }
    }
    catch (error) {
      console.log(error);
    }
    finally {
      progressIndicator(false, '');
    }
  }

  private isInvalidPolicyStatus() {
    const status = this.formContext.getAttribute(FIELDS.policy.statuscode).getValue();
    const cometCovId = this.formContext.getAttribute(FIELDS.policy.er_case_cov_id).getValue();

    if (status != POLICY_STATUS.Active && cometCovId == null) {
      return true;
    }
    else
      return false;
  }

  private async getCometAccountNumber(): Promise<string> {
    let accountNumber = null
    const group = this.formContext.getAttribute(FIELDS.policy.hsl_groupid)?.getValue();
    if (group) {
      const groupId = group[0].id.replace(/[{}]/g, "");
      const acct = await Xrm.WebApi.retrieveRecord(ENTITIES.account, groupId, '?$select=er_acct_num');
      accountNumber = acct.er_acct_num;
    }
    return accountNumber
  }

  private async validateCommissionsForNCSRequest(): Promise<string[]> {
    let errors: string[] = [];
    const [commissions, nonPrimaryCommissions] = await Promise.all([this.retrieveCommissions(), this.retrieveNonPrimaryCommissions()])

    if (nonPrimaryCommissions && nonPrimaryCommissions.length > 0) {
      errors.push(MESSAGES.nonPrimaryCommissionTypeMissing)
    }

    if (commissions && commissions.length > 0) {
      var brokers = commissions.filter(function (record) {
        return record.er_agentrole == 1
      });

      if (brokers && brokers.length == 0)
        errors.push(MESSAGES.brokerMissing)
      else if (brokers[0]._er_agentid_value == null)
        errors.push(MESSAGES.agentMissingInBroker)

      var executives = commissions.filter(function (record) {
        return record.er_agentrole == 2
      });
      if (executives && executives.length == 0)
        errors.push(MESSAGES.accountExecutiveMissing);
      else if (executives[0]._er_agentid_value == null)
        errors.push(MESSAGES.agentMissingInAE)
    }
    else
      errors.push(MESSAGES.brokerAndAEMissing)

    return errors;
  }

  private async retrieveCommissions(): Promise<any> {
    var commissions;
    var commissionXml = CONFIG.BrokerAECommissionFetch.replace('{policyid}', this.formContext.data.entity.getId());
    var encodedComXml = encodeURIComponent(commissionXml)
    await Xrm.WebApi.retrieveMultipleRecords(ENTITIES.er_commissions, `?fetchXml=${encodedComXml}`).then(
      function success(result) {
        if (result && result.entities.length > 0) {
          commissions = result.entities;
        }
      },
      function error(er) {
        console.log(er);
      }
    );
    return commissions;
  }

  private async retrieveNonPrimaryCommissions(): Promise<any> {
    var commissions;
    var commissionXml = CONFIG.NnonPrimaryComissions.replace('{policyid}', this.formContext.data.entity.getId());
    var encodedComXml = encodeURIComponent(commissionXml)
    await Xrm.WebApi.retrieveMultipleRecords(ENTITIES.er_commissions, `?fetchXml=${encodedComXml}`).then(
      function success(result) {
        if (result && result.entities.length > 0) {
          commissions = result.entities;
        }
      },
      function error(er) {
        console.log(er);
      }
    );
    return commissions;
  }

  async validateCarriers(): Promise<string[]> {

    let errors: string[] = [];
    const promises = [];
    const division = this.formContext.getAttribute(FIELDS.policy.er_branch)?.getValue();

    if (division == DIVISION.EmersonRogers) {

      const lob = this.formContext.getAttribute(FIELDS.policy.hsl_lineofbusinessid)?.getValue();
      const insurancCarrier = this.formContext.getAttribute(FIELDS.policy.er_insurancecarrierid)?.getValue();
      const commissionCarrier = this.formContext.getAttribute(FIELDS.policy.er_commissioncarrierid)?.getValue();

      if (insurancCarrier && lob) {
        const insuranceId = insurancCarrier[0].id.replace(/[{}}]/g, '');
        const lobId = lob[0].id.replace(/[{}}]/g, '');
        promises.push(
          Xrm.WebApi.retrieveMultipleRecords(ENTITIES.er_carrierlineofbusiness, `?$select=er_carrierlineofbusinessid&$filter=(_er_carrierid_value eq ${insuranceId} and _er_lineofbusinessid_value eq ${lobId} and er_isvalidforinsurance eq true)`).then(
            function success(result) {
              if (result.entities.length == 0)
                errors.push(MESSAGES.invalidLOBInsurance);
            }
          )
        )
      }

      if (commissionCarrier && lob) {
        const commissionId = commissionCarrier[0].id.replace(/[{}}]/g, '');
        const lobId = lob[0].id.replace(/[{}}]/g, '');
        promises.push(
          Xrm.WebApi.retrieveMultipleRecords(ENTITIES.er_carrierlineofbusiness, `?$select=er_carrierlineofbusinessid&$filter=(_er_carrierid_value eq ${commissionId} and _er_lineofbusinessid_value eq ${lobId} and er_isvalidforcommission eq true)`).then(
            function success(result) {
              if (result.entities.length == 0)
                errors.push(MESSAGES.invalidLOBCommission)
            }
          )
        )
      }
    }
    await Promise.all(promises);
    return errors;
  }

  private validateNewPolicyFields(): string[] {
    let errors: string[] = []
    const group = this.formContext.getAttribute(FIELDS.policy.hsl_groupid)?.getValue();
    const branch = this.formContext.getAttribute(FIELDS.policy.er_branch)?.getValue();
    const paymentFreq = this.formContext.getAttribute(FIELDS.policy.er_paymentfrequencyid)?.getValue()
    const premiumPayment = this.formContext.getAttribute(FIELDS.policy.er_premiumpayment)?.getValue();
    const acqType = this.formContext.getAttribute(FIELDS.policy.er_acq_type)?.getValue();
    const office = this.formContext.getAttribute(FIELDS.policy.er_officeid)?.getValue();
    const commissionType = this.formContext.getAttribute(FIELDS.policy.er_commissiontype)?.getValue();
    const eligibleEmployee = this.formContext.getAttribute(FIELDS.policy.er_eligibleemployees)?.getValue();
    const enrolled = this.formContext.getAttribute(FIELDS.policy.er_numenrolled)?.getValue();
    const policyNumber = this.formContext.getAttribute(FIELDS.policy.hsl_policynumber)?.getValue();
    const newBusinessDate = this.formContext.getAttribute(FIELDS.policy.er_newbusinesseffectivedate)?.getValue();
    const originationDate = this.formContext.getAttribute(FIELDS.policy.er_originationdate)?.getValue();
    const renewalDate = this.formContext.getAttribute(FIELDS.policy.er_renewaldate).getValue();
    const deptGrouping = this.formContext.getAttribute(FIELDS.policy.er_departmentgrouping)?.getValue();
    const isStdCommission = this.formContext.getAttribute(FIELDS.policy.er_isstandardcommission)?.getValue();
    const stdCommissionType = this.formContext.getAttribute(FIELDS.policy.er_standardcommissiontypecode)?.getValue();
    const department = this.formContext.getAttribute(FIELDS.policy.er_departmentid).getValue();
    const state = this.formContext.getAttribute(FIELDS.policy.er_stateid).getValue();
    const lob = this.formContext.getAttribute(FIELDS.policy.hsl_lineofbusinessid).getValue();
    const commission = this.formContext.getAttribute(FIELDS.policy.er_commissioncarrierid).getValue();
    const insurance = this.formContext.getAttribute(FIELDS.policy.er_insurancecarrierid).getValue();

    if (group == null) errors.push(MESSAGES.policyGroupMissing);
    if (branch == null) errors.push(MESSAGES.divisionEmpty);
    if (paymentFreq == null) errors.push(MESSAGES.paymentFrequencyEmpty);
    if (premiumPayment == null) errors.push(MESSAGES.premiumPaymentEmpty);
    if (acqType == null) errors.push(MESSAGES.acquisitionEmpty);
    if (office == null) errors.push(MESSAGES.officeEmpty);
    if (commissionType == null) errors.push(MESSAGES.commissionTypeEmpty);
    if (eligibleEmployee == null) errors.push(MESSAGES.eligibleEmpNumberEmpty);
    if (enrolled == null) errors.push(MESSAGES.enrolledNumberEmpty);
    if (policyNumber == null) errors.push(MESSAGES.policyNumberEpty);
    if (newBusinessDate == null) errors.push(MESSAGES.newBusinessEffDateEmpty);
    if (originationDate == null) errors.push(MESSAGES.originationDateEmpty);
    if (renewalDate == null) errors.push(MESSAGES.renewalDateEmpty);
    if (deptGrouping == null) errors.push(MESSAGES.departmentGroupingEmpty);
    if (isStdCommission == null) errors.push(MESSAGES.standardCommissionEmpty);
    if (isStdCommission == true && stdCommissionType == null) errors.push(MESSAGES.standardCommissionTypeEmpty);
    if (department == null) errors.push(MESSAGES.departmentEmpty);
    if (state == null) errors.push(MESSAGES.policyStateEmpty);
    if (lob == null) errors.push(MESSAGES.lobEmpty);
    if (commission == null) errors.push(MESSAGES.commissionCarrierEmpty)
    if (insurance == null) errors.push(MESSAGES.insuranceCarrierEmpty)

    return errors;
  }

  private validateRewritePolicyFields(): string[] {
    let errors: string[] = [];

    const acctNum = this.formContext.getAttribute(FIELDS.policy.er_acct_num)?.getValue();
    const acqtype = this.formContext.getAttribute(FIELDS.policy.er_acq_type)?.getValue();
    const commissionType = this.formContext.getAttribute(FIELDS.policy.er_commissiontype)?.getValue();
    const effectiveDate = this.formContext.getAttribute(FIELDS.policy.hsl_effectivedate)?.getValue();
    const originationDate = this.formContext.getAttribute(FIELDS.policy.er_originationdate)?.getValue();
    const newBusinessDate = this.formContext.getAttribute(FIELDS.policy.er_newbusinesseffectivedate)?.getValue();
    const renewalDate = this.formContext.getAttribute(FIELDS.policy.er_renewaldate)?.getValue();
    const paymentFreq = this.formContext.getAttribute(FIELDS.policy.er_paymentfrequencyid)?.getValue();
    const premiumPayment = this.formContext.getAttribute(FIELDS.policy.er_premiumpayment)?.getValue();
    const elegibleEmployee = this.formContext.getAttribute(FIELDS.policy.er_eligibleemployees).getValue();
    const numEnrolled = this.formContext.getAttribute(FIELDS.policy.er_numenrolled).getValue();
    const department = this.formContext.getAttribute(FIELDS.policy.er_departmentid).getValue();
    const lob = this.formContext.getAttribute(FIELDS.policy.hsl_lineofbusinessid).getValue();
    const commission = this.formContext.getAttribute(FIELDS.policy.er_commissioncarrierid).getValue();
    const insurance = this.formContext.getAttribute(FIELDS.policy.er_insurancecarrierid).getValue();

    if (acctNum == null) errors.push(MESSAGES.policyCometAccEmpty);
    if (acqtype == null) errors.push(MESSAGES.acquisitionEmpty);
    if (commissionType == null) errors.push(MESSAGES.commissionTypeEmpty);
    if (effectiveDate == null) errors.push(MESSAGES.policyEffectiveDateEmpty);
    if (originationDate == null) errors.push(MESSAGES.originationDateEmpty);
    if (newBusinessDate == null) errors.push(MESSAGES.newBusinessEffDateEmpty);
    if (renewalDate == null) errors.push(MESSAGES.renewalDateEmpty);
    if (paymentFreq == null) errors.push(MESSAGES.paymentFrequencyEmpty);
    if (premiumPayment == null) errors.push(MESSAGES.premiumPaymentEmpty);
    if (elegibleEmployee == null) errors.push(MESSAGES.eligibleEmpNumberEmpty);
    if (numEnrolled == null) errors.push(MESSAGES.enrolledNumberEmpty);
    if (department == null) errors.push(MESSAGES.departmentEmpty);
    if (lob == null) errors.push(MESSAGES.lobEmpty);
    if (commission == null) errors.push(MESSAGES.commissionCarrierEmpty)
    if (insurance == null) errors.push(MESSAGES.insuranceCarrierEmpty)

    return errors;
  }

  private async validateNewPolicyRelatedFields(accountNumber: string): Promise<string[]> {
    let errors: string[] = [];

    const paymentFreq = this.formContext.getAttribute(FIELDS.policy.er_paymentfrequencyid)?.getValue();
    const group = this.formContext.getAttribute(FIELDS.policy.hsl_groupid).getValue();
    const branch = this.formContext.getAttribute(FIELDS.policy.er_branch).getValue();
    const department = this.formContext.getAttribute(FIELDS.policy.er_departmentid).getValue();
    const state = this.formContext.getAttribute(FIELDS.policy.er_stateid).getValue();
    const office = this.formContext.getAttribute(FIELDS.policy.er_officeid).getValue();
    const lob = this.formContext.getAttribute(FIELDS.policy.hsl_lineofbusinessid).getValue();
    const commission = this.formContext.getAttribute(FIELDS.policy.er_commissioncarrierid).getValue();
    const insurance = this.formContext.getAttribute(FIELDS.policy.er_insurancecarrierid).getValue();
    let paymentFreqName;

    try {
      const promises = [];

      if (paymentFreq) {
        paymentFreqName = paymentFreq[0].name;
        const id = paymentFreq[0].id.replace(/[{}]/g, '');

        promises.push(
          Xrm.WebApi.retrieveRecord(ENTITIES.er_paymentfrequency, id, `?$select=er_ren_mode_id`).then(result => {
            if (result.er_ren_mode_id == null) {
              const messages = MESSAGES.renModeIdMissing.replace('{frequencyName}', paymentFreqName);
              errors.push(messages);
            }
          })
        );
      }

      if (group) {
        const groupId = group[0].id.replace(/[{}]/g, '');
        const fetchXML = CONFIG.policyGroupFetch.replace('{accountid}', groupId);
        const encodedFetchXml = encodeURIComponent(fetchXML);

        promises.push(
          Xrm.WebApi.retrieveMultipleRecords(ENTITIES.account, `?fetchXml=${encodedFetchXml}`).then(result => {
            const entity = result.entities[0];

            if (entity.er_accounttypechoice == null)
              errors.push(MESSAGES.groupAccountTypeMissing);
            else if (![ACCOUNT_TYPE.EmployerGroup, ACCOUNT_TYPE.Individual, ACCOUNT_TYPE.Medicare].includes(entity.er_accounttypechoice)) {
              errors.push(MESSAGES.groupInvalidAccountType);
            }

            if (accountNumber == null && branch == DIVISION.Mba) {
              if (entity.er_accounttypechoice == ACCOUNT_TYPE.EmployerGroup) {
                if (entity['ac_st.hsl_abbreviation'] == null)
                  errors.push(MESSAGES.stateAbrEmpty);
                if (entity.address1_postalcode == null)
                  errors.push(MESSAGES.zipCodeEmpty);
                if (entity.er_employergroupname == null)
                  errors.push(MESSAGES.employerGroupNameEempty);
              } else if ([ACCOUNT_TYPE.Individual, ACCOUNT_TYPE.Medicare].includes(entity.er_accounttypechoice)) {
                if (entity['ac_st.hsl_abbreviation'] == null)
                  errors.push(MESSAGES.stateAbrEmpty);
                if (entity.address1_postalcode == null)
                  errors.push(MESSAGES.zipCodeEmpty);
                if (entity['ac_con.firstname'] == null || entity['ac_con.lastname'] == null)
                  errors.push(MESSAGES.primaryContactNameEmpty);
              }
            }
          })
        );
      }

      if (department) {
        const deptId = department[0].id.replace(/[{}]/g, '');

        promises.push(
          Xrm.WebApi.retrieveRecord(ENTITIES.er_department, deptId, `?$select=er_dept_type`).then(result => {
            if (result.er_dept_type == null)
              errors.push(MESSAGES.departmentEmpty);
          })
        );
      }

      if (state) {
        const id = state[0].id.replace(/[{}]/g, '');

        promises.push(
          Xrm.WebApi.retrieveRecord(ENTITIES.hsl_state, id, `?$select=hsl_abbreviation`).then(result => {
            if (result.hsl_abbreviation == null)
              errors.push(MESSAGES.stateAbrEmpty);
          })
        );
      }

      if (lob) {
        const id = lob[0].id.replace(/[{}]/g, '');

        promises.push(
          Xrm.WebApi.retrieveRecord(ENTITIES.hsl_lineofbusiness, id, `?$select=er_instype,hsl_name`).then(result => {
            if (result.er_instype == null) {
              const message = MESSAGES.lobInsTypeMissing.replace('{lob}', result.hsl_name);
              errors.push(message);;
            }
          })
        );
      }

      if (commission) {
        const id = commission[0].id.replace(/[{}]/g, '');

        promises.push(
          Xrm.WebApi.retrieveRecord(ENTITIES.account, id, `?$select=er_agent_carr_id`).then(result => {
            if (result.er_agent_carr_id == null)
              errors.push(MESSAGES.commissionCarrierEmpty);
          })
        );
      }

      if (insurance) {
        const id = insurance[0].id.replace(/[{}]/g, '');

        promises.push(
          Xrm.WebApi.retrieveRecord(ENTITIES.account, id, `?$select=er_agent_carr_id`).then(result => {
            if (result.er_agent_carr_id == null)
              errors.push(MESSAGES.insuranceCarrierEmpty);
          })
        );
      }

      // Wait for all promises to resolve
      await Promise.all(promises);
    } catch (error) {
      console.error(error);
    }

    return errors;
  }

  private async validateRewritePolicyRelatedFields(): Promise<string[]> {
    let errors: string[] = [];
    let promises = [];

    let paymentFreqName: string, freqquencyRenMode: string, er_associationcometid: string;

    const paymentFreq = this.formContext.getAttribute(FIELDS.policy.er_paymentfrequencyid)?.getValue();
    const association = this.formContext.getAttribute(FIELDS.policy.er_associationid)?.getValue();
    const previousPolicy = this.formContext.getAttribute(FIELDS.policy.er_previouspolicyid).getValue();
    const department = this.formContext.getAttribute(FIELDS.policy.er_departmentid).getValue();
    const lob = this.formContext.getAttribute(FIELDS.policy.hsl_lineofbusinessid).getValue();
    const commission = this.formContext.getAttribute(FIELDS.policy.er_commissioncarrierid).getValue();
    const insurance = this.formContext.getAttribute(FIELDS.policy.er_insurancecarrierid).getValue();

    if (paymentFreq) {
      paymentFreqName = paymentFreq[0].name;
      const id = paymentFreq[0].id.replace(/[{}]/g, '');
      promises.push(
        Xrm.WebApi.retrieveRecord(ENTITIES.er_paymentfrequency, id, `?$select=er_ren_mode_id`).then(
          function success(result) {
            if (result.er_ren_mode_id == null) {
              const messages = MESSAGES.renModeIdMissing.replace('{frequencyName}', paymentFreqName);
              errors.push(messages);
            }
          }
        )
      )
    }


    if (association) {
      const id = association[0].id.replace(/[{}]/g, '');
      promises.push(
        Xrm.WebApi.retrieveRecord(ENTITIES.account, id, `?$select=er_associationcometid`).then(
          function success(result) {
            if (result.er_associationcometid == null)
              errors.push(MESSAGES.associationEmpty);
          }
        )
      )
    }

    if (previousPolicy) {
      const id = previousPolicy[0].id.replace(/[{}]/g, '');
      promises.push(
        Xrm.WebApi.retrieveRecord(ENTITIES.hsl_policy, id, `?$select=er_case_cov_id`).then(
          function success(result) {
            if (result.er_case_cov_id == null)
              errors.push(MESSAGES.previousCometIdEmpty);
          }
        )
      )
    }

    if (department) {
      const deptId = department[0].id.replace(/[{}]/g, '');

      promises.push(
        Xrm.WebApi.retrieveRecord(ENTITIES.er_department, deptId, `?$select=er_dept_type`).then(result => {
          if (result.er_dept_type == null)
            errors.push(MESSAGES.departmentEmpty);
        })
      );
    }

    if (lob) {
      const id = lob[0].id.replace(/[{}]/g, '');

      promises.push(
        Xrm.WebApi.retrieveRecord(ENTITIES.hsl_lineofbusiness, id, `?$select=er_instype,hsl_name`).then(result => {
          if (result.er_instype == null) {
            const message = MESSAGES.lobInsTypeMissing.replace('{lob}', result.hsl_name);
            errors.push(message);;
          }
        })
      );
    }

    if (commission) {
      const id = commission[0].id.replace(/[{}]/g, '');

      promises.push(
        Xrm.WebApi.retrieveRecord(ENTITIES.account, id, `?$select=er_agent_carr_id`).then(result => {
          if (result.er_agent_carr_id == null)
            errors.push(MESSAGES.commissionCarrierEmpty);
        })
      );
    }

    if (insurance) {
      const id = insurance[0].id.replace(/[{}]/g, '');

      promises.push(
        Xrm.WebApi.retrieveRecord(ENTITIES.account, id, `?$select=er_agent_carr_id`).then(result => {
          if (result.er_agent_carr_id == null)
            errors.push(MESSAGES.insuranceCarrierEmpty);
        })
      );
    }
    await Promise.all(promises);
    return errors
  }
}