import { exec } from "child_process";
import EventContext = Xrm.Events.EventContext;
import { COMMON_LABELS, convertToEdmDate, displayAlert, displayAlertPromise, progressIndicator, areGuidsEqual, getRelatedParentAndLocations, CONFIG } from "./common";
import { debug } from "console";
import { promises } from "dns";

interface IncidentRecord {
  incidentId: string;
  accountExecutiveId: string | null;
  agencyId: string | null;
  agentId: string | null;
  branchCode: string | null;
  departmentId: string | null;
  requestedEffectiveDate: Date | null;
  eligibleLives: number | null;
  groupIndividualId: string | null;
  insuranceCarrierId: string | null;
  officeId: string | null;
  originatingOpportunityId: string | null;
  renewalDate: Date | null;
  groupsizecode: string | null;
  stateid: string | null;
  teamcode: string | null;
  renewaldate2: Date | null;
  policylength: number | null,
  fundingtypecode: number | null,
  customerContact: string | null,
  association: string | null,
  er_cobrokerid: string | null
}

interface LineOfBusinessRecord {
  hsl_lineofbusinessid: string | null;
  createdon: Date | null;
  er_linesofcoveragecode: string | null;
  statecode: number | null;
}

interface OperationRecord {
  er_linesofcoveragecode: string;
  hsl_lineofbusinessid: string | null;
  selectedCoverageCode: number;
  hsl_policyid: string | null;
  operationStatus: string;
}

interface EntitySetRecord {
  er_linesofcoveragecode: number | null;
  er_installationcaseid: string | null;
  er_case_cov_id: string | null;
  er_ncsrequestid: string | null;
}

interface DeletePolicyStatus {
  status: number;
  message: string[];
}

const VIEWS = {
  activePolicy: 'fc29b43f-01ea-ef11-9341-000d3a34d472', // All Active Policies
  activeMajorMissingItems: 'f4901633-f792-f011-b4cb-0022482d3fe4',
  activeMinorMissingItems: '9dc0f600-f892-f011-b4cb-7c1e520b2561',
  completedMajorMissingItems: '3909d684-f792-f011-b4cc-7c1e520b432e',
  compleedMinorMissingItems: 'd19b03c2-f792-f011-b4cb-7c1e520d719c',
  groupCaseInstallationPolicies: 'b0272cc1-78f1-f011-8407-7c1e520d74b2',
  indMedCaseInstallationPolicies: '2e077e0e-76f1-f011-8407-002248246798'
}
const GRIDOPTION = {
  toolbar: 'Toolbar',
  quickcreate: 'quickcreate',
  case_policy: 'er_hsl_policy_InstallationCaseId_incident',
  case_missing_items: 'er_casemissingitem_CaseId_incident',
  updatePolicy: 'UpdatePolicy',
  updatePolicyTxt: 'Update Policies',
  createPolicies: 'CreatePolicies',
  createPoliciesTxt: 'Create Policies',
}

const INCIDENTFIELDS = {
  incidentId: "incidentid",
  accountExecutiveId: "_er_accountexecutiveid_value",
  agencyId: "_er_agencyid_value",
  agentId: "_er_agentid_value",
  branchCode: "er_branchcode",
  state: "er_state",
  departmentId: "_er_departmentid_value",
  requestedEffectiveDate: "er_requestedeffectivedate",
  eligibleLives: "er_eligiblelives",
  groupIndividualId: "_er_groupindividualid_value",
  insuranceCarrierId: "_er_insurancecarrierid_value",
  officeId: "_er_officeid_value",
  originatingOpportunityId: "_er_originatingopportunityid_value",
  renewalDate: "er_renewaldate2",
  groupsizecode: "er_groupsizecode",
  stateId: '_er_state_value',
  teamCode: 'er_teamcode',
  renewaldate2: 'er_renewaldate2',
  policylength: 'er_policylength',
  linesofcoveragecode: 'er_linesofcoveragecode',
  fundingtypecode: 'er_fundingtypecode',
  title: 'title',
  customerContact: '_er_customercontactid_value',
  association: '_er_associationid_value',
  cobrokerid: '_er_cobrokerid_value'
};
const POLICYFIELDS = {

  hsl_policyid: 'hsl_policyid',
  er_installationcaseid: '_er_installationcaseid_value',
  er_case_cov_id: 'er_case_cov_id',
  hsl_lineofbusinessid: 'hsl_lineofbusinessid'
};

const LOBFIELDS = {
  hsl_lineofbusinessid: 'hsl_lineofbusinessid',
  createdon: 'createdon',
  er_linesofcoveragecode: 'er_linesofcoveragecode',
  statecode: 'statecode'
}

const MISSINGCASEFIELDS = {
  er_casemissingitem: 'er_casemissingitem',
  er_type: 'er_type',
  er_caseid: 'er_caseid',
  er_caseidname: 'er_caseidname',
  er_caseidtype: 'er_caseidtype'
}

enum caseType {
  Major = 1,
  Minor = 2
}
enum GROUP_INDIVIDUAL_TYPE {
  EmployerGroup = 4,
  Individual = 5,
  Medicare = 6
}

enum Status {
  Failed = 0,
  Success = 1
}

enum Branchcode {
  EmersonRogers = 51,
  MBA = 52
}

const ODATABINDKEYS = {
  hsl_groupid: 'hsl_groupid@odata.bind',
  er_AgencyId: 'er_AgencyId@odata.bind',
  er_BrokerId: 'er_BrokerId@odata.bind',
  er_DepartmentId: 'er_DepartmentId@odata.bind',
  er_OfficeId: 'er_OfficeId@odata.bind',
  er_AccountExecutiveid: 'er_AccountExecutiveid@odata.bind',
  er_InsuranceCarrierId: "er_InsuranceCarrierId@odata.bind",
  hsl_opportunityid: 'hsl_opportunityid@odata.bind',
  er_InstallationCaseId: 'er_InstallationCaseId@odata.bind',
  er_stateId: 'er_StateId@odata.bind',
  hsl_lineofbusinessid: 'hsl_lineofbusinessid@odata.bind',
  er_CustomerContactid: 'er_CustomerContactid@odata.bind',
  er_AssociationId: 'er_AssociationId@odata.bind',
  er_cobrokerid: 'er_CoBrokerid@odata.bind'
}
const ENTITY = {
  accounts: 'accounts',
  account: 'account',
  er_departments: 'er_departments',
  er_offices: 'er_offices',
  systemusers: 'systemusers',
  opportunities: 'opportunities',
  incidents: 'incidents',
  incident: 'incident',
  hsl_policy: 'hsl_policy',
  contacts: 'contacts',
  hsl_states: 'hsl_states',
  hsl_lineofbusinesses: 'hsl_lineofbusinesses',
  hsl_lineofbusiness: 'hsl_lineofbusiness',
  contact: 'contact',
  hsl_state: 'hsl_state'
}


const CASEFIELDS = {
  subjectid: 'subjectid',
  er_agencyid: 'er_agencyid',
  er_officeid: 'er_officeid',
  groupIndividual: 'er_groupindividualid',
  er_agentid: 'er_agentid',
  er_sendmiautomatically: 'er_sendmiautomatically',
  er_insurancecarrierid: 'er_insurancecarrierid',
  er_ismbabstgrouprenewal: 'er_ismbabstgrouprenewal',
  er_policyid: 'er_policyid'
}

const BPFIDS = {
  CaseInstallation: "D275F672-D479-43C5-8866-5466645845FF", //Case - Case Installation
  DefaultCase: "ae3f6869-66dc-f011-8544-0022482d3fe4", //ER - Case Process
  OnlineEnrollmentBuildServiceProcess: "E4928A80-A1DC-F011-8544-0022482D3FE4", //Online Enrollment Build Service Process
  EligibilityServiceProcess: "EC0DE195-A4DC-F011-8544-6045BDEF42FA", //Eligibility Service Process
  MBABSTGroupRenewal: "02f4bbe7-e91b-f111-8341-7c1e520b100a", // MBA - BST Group Renewal
}

const SUBJECTOPTIONIDS = {
  caseInstallationId: '4F1D118B-F36D-F011-BEC2-6045BDED4DBA',
  OnlineEnrollmentBuildServiceId: '31A26A04-66DC-F011-8544-000D3A332B4B',
  EligibilityServiceId: '631C6F0A-66DC-F011-8544-000D3A332B4B',
  PolicyRrenewal: "750636e5-ae76-f011-b4cc-6045bded4dba",
  BORNewCustomer: 'AF79CCEE-7A3A-F111-88B4-00224802F389'
}

const MESSAGE = {
  updatePolicyDialogTitle: 'Update Policies',
  updatePolicyErrorTitle: 'Unable to Update Policies',
  updatePolicyMessage: 'The Update Policies process will only update the related Policies that have not been processed in Comet. The fields in the Information section of the Case Installation will overwrite what is currently on the Policies. Click on OK to proceed.',
  incidentRetrieveErrorMessage: 'Failed to retrieve the incident record',
  ok: 'Ok',
  updateInProgress: 'Update policies in-progress',
  createInProgress: 'Create policies in-progress',
  errorDetails: 'Error details:',
  failedCount: 'Policy record(s) update failed.',
  updatedCount: 'Policy record(s) update successfully',
  lineOfCoverageMsg: "Please select at least one Line of Coverage before creating a policy.",
  createPolicyDialogTitle: 'Create Policies',
  deletePolicyDialogTitle: 'Delete Policies',
  configureLineOfBusiness: 'Please configure the line of business for selected line(s) of coverage.',
  missingAgentOrEmail: 'Missing Agent, or the Agent set does not have an email set. Set an Agent that has an email set to be able to run the Send MI Automatically automation.',

}

const FETCH_POLICIES_XML_TEMPLATE = `
    <fetch version="1.0" output-format="xml-platform" mapping="logical" distinct="false">
        <entity name="hsl_policy">
            <attribute name="hsl_policyid" />
            <attribute name="er_installationcaseid" />
            <attribute name="er_lineofcoveragecode" />
            <attribute name="hsl_lineofbusinessid" />
            <attribute name="er_case_cov_id" />
            <attribute name="er_ncsrequestid" />
            <filter type="and">
                <condition attribute="er_installationcaseid" operator="eq" value="{incidentId}" />
            </filter>
        </entity>
    </fetch>`;
const FETCH_LOBS_XML_TEMPLATE = `
    <fetch version="1.0" output-format="xml-platform" mapping="logical" distinct="false">
        <entity name="hsl_lineofbusiness">
          <attribute name="hsl_lineofbusinessid" />
          <attribute name="createdon" />
          <attribute name="er_linesofcoveragecode" />
          <attribute name="statecode" />
            <filter type="or">
              <condition attribute="er_linesofcoveragecode" operator="contain-values">
              {values}
              </condition>
            </filter>
          <order attribute="createdon" />
        </entity>
      </fetch>`;

const OPERATIONS = {
  skip: 'skip',
  delete: 'delete',
  insert: 'insert'
}


export async function onLoad(executionContext: Xrm.Events.EventContext) {
  const formContext = executionContext.getFormContext();
  formContext.getAttribute(CASEFIELDS.subjectid)?.addOnChange(onSubjectChange);
  formContext.getAttribute(CASEFIELDS.er_policyid)?.addOnChange(onPolicyChange);
  formContext.getAttribute(CASEFIELDS.er_agencyid)?.addOnChange(onAgencyChange);
  formContext.getAttribute(CASEFIELDS.er_officeid)?.addOnChange(onOfficeChange);
  formContext.getAttribute(CASEFIELDS.er_sendmiautomatically)?.addOnChange(onSendMIChange);
  formContext.getAttribute(INCIDENTFIELDS.branchCode)?.addOnChange(onDivisionChange);
  formContext.getAttribute(INCIDENTFIELDS.state)?.addOnChange(onStateChange);

  filterGroupIndividualLookup(executionContext);
  filterAgentLookup(executionContext);
  setBPFBySubject(executionContext);
  filterInsCarrier(executionContext);

}

function onDivisionChange(executionContext) {
  filterInsCarrier(executionContext);
  setBPFBySubject(executionContext, true);
}

function onPolicyChange(executionContext) {
  const formContext = executionContext.getFormContext();
  const division = formContext.getAttribute(INCIDENTFIELDS.branchCode)?.getValue();
  const subjectValue = formContext.getAttribute(CASEFIELDS.subjectid).getValue();
  const selectedSubjectId = subjectValue !== null ? subjectValue[0].id.replace(/[{}]/g, "") : null;
  const ismbabstgrouprenewal = formContext.getAttribute(CASEFIELDS.er_ismbabstgrouprenewal)?.getValue();

  if (selectedSubjectId && ismbabstgrouprenewal && division == Branchcode.MBA && areGuidsEqual(selectedSubjectId, SUBJECTOPTIONIDS.PolicyRrenewal)) {
    setBPFBySubject(executionContext, true);
  }
}


function onStateChange(executionContext) {
  filterInsCarrier(executionContext);
}

async function filterInsCarrier(executionContext) {

  const formContext = executionContext.getFormContext();

  const divisionVal = formContext.getAttribute(INCIDENTFIELDS.branchCode)?.getValue();
  const stateVal = formContext.getAttribute(INCIDENTFIELDS.state)?.getValue();

  let filter = `<filter>
                    <condition attribute="statecode" operator="eq" value="0" />
                    <condition attribute="er_accounttypechoice" operator="eq" value="7" />
                     <condition attribute="er_divisioncode" operator="contain-values">
                            <value>${divisionVal}</value></condition>`

  if (stateVal) {
    const id = stateVal[0].id.replace(/[{}}]/g, '');
    const result = await Xrm.WebApi.retrieveRecord(ENTITY.hsl_state, id, "?$select=er_statecode");
    const stateCode = result.er_statecode;

    filter += ` <condition attribute="er_contractsbystate" operator="contain-values">
                            <value>${stateCode}</value></condition>`
  }
  filter += `</filter>`

  const insuranceCtrl = formContext.getControl(CASEFIELDS.er_insurancecarrierid);

  if (insuranceCtrl._customPreSearchHandler) {
    insuranceCtrl.removePreSearch(insuranceCtrl._customPreSearchHandler);
  }

  const newHandler = function () {
    insuranceCtrl.addCustomFilter(filter, "account");
  };

  insuranceCtrl._customPreSearchHandler = newHandler;

  insuranceCtrl.addPreSearch(newHandler);
}


class CasePoliciesConfig {

  async loadGridConfig(e: EventContext) {

    const formContext = e.getFormContext();
    const incidentId = formContext.data.entity.getId().replace(/[{}]/g, "");
    const groupIndividual = formContext.getAttribute(CASEFIELDS.groupIndividual)?.getValue();
    let groupIndividualType;

    if (groupIndividual) {
      const id = groupIndividual[0].id.replace(/[{}]/g, '');

      const result = await Xrm.WebApi.retrieveRecord(ENTITY.account, id, `?$select=er_accounttypechoice&$filter=(accountid eq ${id})`)
      if (result) {
        groupIndividualType = result.er_accounttypechoice
      }
    }

    return {
      view: (groupIndividualType == GROUP_INDIVIDUAL_TYPE.Individual || groupIndividualType == GROUP_INDIVIDUAL_TYPE.Medicare) ? VIEWS.indMedCaseInstallationPolicies : VIEWS.groupCaseInstallationPolicies,
      allowCreate: false,
      allowUpdate: true,
      allowDelete: false,
      pageSize: 250,
      batchEdit: true,
      clientSideOperations: true,
      crossPageSelection: true,// this flag need to be true for paging - next page
      createLocation: GRIDOPTION.toolbar,
      selectionMode: 2,
      relationship: GRIDOPTION.case_policy,
      createMode: GRIDOPTION.quickcreate,
      toolbarCommands: [
        {
          text: GRIDOPTION.createPoliciesTxt,
          name: GRIDOPTION.createPolicies,
          textWidth: 10,
          click: async (gridCtx: any) => {
            formContext.data.save().then(async () => {
              const currentCase = await this.retrieveCaseRecord(incidentId);
              const linesofCoverage = formContext.getAttribute(INCIDENTFIELDS.linesofcoveragecode);
              const coverageCodes = linesofCoverage.getValue();

              if (coverageCodes) {
                progressIndicator(true, MESSAGE.createInProgress);
                const linesofCoverageCodeValues = Array.isArray(coverageCodes) && coverageCodes.every(val => typeof val === 'number') ? coverageCodes : [];
                await this.processPolicies(currentCase, linesofCoverageCodeValues, gridCtx);
                gridCtx.grid.refresh();
                progressIndicator(false, '');
              }
              else
                displayAlert(MESSAGE.createPolicyDialogTitle, MESSAGE.lineOfCoverageMsg, MESSAGE.ok);
            }).catch(error => { displayAlert(MESSAGE.createPolicyDialogTitle, error.message, MESSAGE.ok); });
          }
        },
        {
          text: GRIDOPTION.updatePolicyTxt,
          name: GRIDOPTION.updatePolicy,
          textWidth: 10,
          click: async (ctx: any) => {

            displayAlertPromise(MESSAGE.updatePolicyDialogTitle, MESSAGE.updatePolicyMessage, MESSAGE.ok)
              .then(async ({ confirmed, reason }) => {
                if (confirmed) {
                  formContext.data.save().then(async () => {
                    progressIndicator(true, MESSAGE.updateInProgress)
                    let currentCase = await this.retrieveCaseRecord(incidentId);
                    await this.updatePolicies(currentCase);
                    progressIndicator(false, '')
                    ctx.grid.refresh();
                  }).catch(error => {
                    displayAlert(MESSAGE.updatePolicyErrorTitle, `Unable to save case: ${error.message}`, MESSAGE.ok);
                  })
                }
              })
              .catch(error => {
                progressIndicator(false, '')
                displayAlert(MESSAGE.updatePolicyErrorTitle, error?.message ? error.message : error, MESSAGE.ok);
              });
          }
        }
      ]
    };
  }

  async retrieveCaseRecord(incidentId: string): Promise<IncidentRecord> {
    const selectFields = Object.values(INCIDENTFIELDS).join(',');

    try {
      const result = await Xrm.WebApi.retrieveRecord(ENTITY.incident, incidentId, `?$select=${selectFields}`);

      return {
        incidentId: result[INCIDENTFIELDS.incidentId],
        accountExecutiveId: result[INCIDENTFIELDS.accountExecutiveId] || null,
        agencyId: result[INCIDENTFIELDS.agencyId] || null,
        agentId: result[INCIDENTFIELDS.agentId] || null,
        branchCode: result[INCIDENTFIELDS.branchCode] || null,
        departmentId: result[INCIDENTFIELDS.departmentId] || null,
        requestedEffectiveDate: result[INCIDENTFIELDS.requestedEffectiveDate] ? new Date(result[INCIDENTFIELDS.requestedEffectiveDate]) : null,
        eligibleLives: result[INCIDENTFIELDS.eligibleLives] || null,
        groupIndividualId: result[INCIDENTFIELDS.groupIndividualId] || null,
        insuranceCarrierId: result[INCIDENTFIELDS.insuranceCarrierId] || null,
        officeId: result[INCIDENTFIELDS.officeId] || null,
        originatingOpportunityId: result[INCIDENTFIELDS.originatingOpportunityId] || null,
        renewalDate: result[INCIDENTFIELDS.renewalDate] ? new Date(result[INCIDENTFIELDS.renewalDate]) : null,
        groupsizecode: result[INCIDENTFIELDS.groupsizecode] || null,
        stateid: result[INCIDENTFIELDS.stateId] || null,
        teamcode: result[INCIDENTFIELDS.teamCode] || null,
        renewaldate2: result[INCIDENTFIELDS.renewaldate2] || null,
        policylength: result[INCIDENTFIELDS.policylength] || null,
        fundingtypecode: result[INCIDENTFIELDS.fundingtypecode],
        customerContact: result[INCIDENTFIELDS.customerContact],
        association: result[INCIDENTFIELDS.association],
        er_cobrokerid: result[INCIDENTFIELDS.cobrokerid]
      };
    } catch (error) {
      progressIndicator(false, '')
      throw new Error(MESSAGE.incidentRetrieveErrorMessage + error.message);
    }
  }


  async updatePolicies(currentCase: IncidentRecord): Promise<void> {
    let errorMessages: string[] = [];

    await Xrm.WebApi.retrieveMultipleRecords(ENTITY.hsl_policy, `?$select=${POLICYFIELDS.hsl_policyid}&$filter=${POLICYFIELDS.er_installationcaseid} eq ${currentCase.incidentId} and ${POLICYFIELDS.er_case_cov_id} eq null`).then(
      async (results) => {

        for (let i in results.entities) {
          let result = results.entities[i];
          let hsl_policyid = result[POLICYFIELDS.hsl_policyid];

          const record = {
            er_branch: currentCase.branchCode,
            er_eligibleemployees: currentCase.eligibleLives,
            hsl_effectivedate: convertToEdmDate(currentCase.requestedEffectiveDate),
            er_renewaldate: convertToEdmDate(currentCase.renewalDate),
            er_groupsizecode: currentCase.groupsizecode,
            er_teamcode: currentCase.teamcode,
            er_policylength: currentCase.policylength
          };

          record[ODATABINDKEYS.hsl_groupid] = currentCase.groupIndividualId ? `/${ENTITY.accounts}(${currentCase.groupIndividualId})` : null;
          record[ODATABINDKEYS.er_AgencyId] = currentCase.agencyId ? `/${ENTITY.accounts}(${currentCase.agencyId})` : null;
          record[ODATABINDKEYS.er_BrokerId] = currentCase.agentId ? `/${ENTITY.contacts}(${currentCase.agentId})` : null;
          record[ODATABINDKEYS.er_DepartmentId] = currentCase.departmentId ? `/${ENTITY.er_departments}(${currentCase.departmentId})` : null;
          record[ODATABINDKEYS.er_OfficeId] = currentCase.officeId ? `/${ENTITY.er_offices}(${currentCase.officeId})` : null;
          record[ODATABINDKEYS.er_AccountExecutiveid] = currentCase.accountExecutiveId ? `/${ENTITY.systemusers}(${currentCase.accountExecutiveId})` : null;
          record[ODATABINDKEYS.er_stateId] = currentCase.stateid ? `/${ENTITY.hsl_states}(${currentCase.stateid})` : null;
          record[ODATABINDKEYS.er_InsuranceCarrierId] = currentCase.insuranceCarrierId ? `/${ENTITY.accounts}(${currentCase.insuranceCarrierId})` : null;
          record[ODATABINDKEYS.hsl_opportunityid] = currentCase.originatingOpportunityId ? `/${ENTITY.opportunities}(${currentCase.originatingOpportunityId})` : null;
          record[ODATABINDKEYS.er_InstallationCaseId] = currentCase.incidentId ? `/${ENTITY.incidents}(${currentCase.incidentId})` : null;
          record[ODATABINDKEYS.er_CustomerContactid] = currentCase.customerContact ? `/${ENTITY.contacts}(${currentCase.customerContact})` : null;
          record[ODATABINDKEYS.er_AssociationId] = currentCase.association ? `/${ENTITY.accounts}(${currentCase.association})` : null
          record[ODATABINDKEYS.er_cobrokerid] = currentCase.er_cobrokerid ? `/${ENTITY.accounts}(${currentCase.er_cobrokerid})` : null

          await Xrm.WebApi.updateRecord(ENTITY.hsl_policy, hsl_policyid, record).then(
            (result) => {
              console.log(result.id);
            },
            (error) => {
              let message = error?.message ? error.message : error;
              if (!errorMessages.includes(message)) {
                errorMessages.push(message);
              }
            }
          );
        }

        if (errorMessages?.length > 0) {
          const errorCount = errorMessages.length;
          progressIndicator(false, '');
          errorMessages.push(MESSAGE.errorDetails);
          errorMessages.push(`${errorCount} ${MESSAGE.failedCount}`);
          errorMessages.push(`${results.entities.length - errorCount} ${MESSAGE.updatedCount}`);
          displayAlert(MESSAGE.updatePolicyDialogTitle, errorMessages.reverse().join('\n'), MESSAGE.ok);
        }
      },
      (error) => {
        progressIndicator(false, '')
        displayAlert(MESSAGE.updatePolicyDialogTitle, error?.message ? error.message : error, MESSAGE.ok);
      }
    );
  }

  async processPolicies(currentCase: IncidentRecord, selectedCoverageCodes: number[], gridCtx: any) {

    try {

      const fetchXml = FETCH_POLICIES_XML_TEMPLATE.replace("{incidentId}", currentCase.incidentId);

      const policiesResult = await Xrm.WebApi.retrieveMultipleRecords(ENTITY.hsl_policy, `?fetchXml=${encodeURIComponent(fetchXml)}`);
      const lineOfBusiness = await this.getLineOfBusinesses(selectedCoverageCodes)
      if (lineOfBusiness?.length > 0) {

        const lineOfBusinessWithOperation = this.setOperationForLineOfBusiness(lineOfBusiness, selectedCoverageCodes, policiesResult.entities);

        if (lineOfBusinessWithOperation) {

          if (lineOfBusinessWithOperation.some(record => record.operationStatus === OPERATIONS.delete)) {
            const recordsToDelete = lineOfBusinessWithOperation.filter(record => record.operationStatus === OPERATIONS.delete);
            await this.deletePolicies(recordsToDelete, gridCtx);
          }

          if (lineOfBusinessWithOperation.some(record => record.operationStatus === OPERATIONS.insert)) {
            const recordsToinsert = lineOfBusinessWithOperation.filter(record => record.operationStatus === OPERATIONS.insert);
            await this.createPolicies(currentCase, recordsToinsert, gridCtx);
          }
        }
      }
      else
        displayAlert(MESSAGE.createPolicyDialogTitle, MESSAGE.configureLineOfBusiness, MESSAGE.ok);

    } catch (error) {
      progressIndicator(false, '')
      displayAlert(MESSAGE.createPolicyDialogTitle, error?.message ? error.message : error, MESSAGE.ok);
    }
  }


  async getLineOfBusinesses(selectedCoverageCodes: number[]): Promise<LineOfBusinessRecord[]> {
    let lineofbusinesses: LineOfBusinessRecord[] = [];

    try {

      const coverageCodes = selectedCoverageCodes.map(code => `<value>${code}</value>`).join('');
      let fetchXml = FETCH_LOBS_XML_TEMPLATE.replace("{values}", coverageCodes);

      const results = await Xrm.WebApi.retrieveMultipleRecords(ENTITY.hsl_lineofbusiness, `?fetchXml=${encodeURIComponent(fetchXml)}`);

      lineofbusinesses = results.entities.map((result): LineOfBusinessRecord => {
        return {
          hsl_lineofbusinessid: result[LOBFIELDS.hsl_lineofbusinessid] || null,
          createdon: result[LOBFIELDS.createdon] ? new Date(result[LOBFIELDS.createdon]) : null,
          er_linesofcoveragecode: result[LOBFIELDS.er_linesofcoveragecode] || null,
          statecode: result[LOBFIELDS.statecode] || null,
        };
      });


    } catch (error) {
      displayAlert(MESSAGE.createPolicyDialogTitle, error?.message ? error.message : error, MESSAGE.ok);
    }

    return lineofbusinesses;
  }

  findOldestActiveLOBRecordByCoverageCode(lineOfBusiness: LineOfBusinessRecord[], selectedCoverageCode: number): LineOfBusinessRecord | null {
    let oldestActiveRecord: LineOfBusinessRecord | null = null;

    lineOfBusiness.forEach(record => {
      const matchesCoverageCode = record.er_linesofcoveragecode.includes(selectedCoverageCode.toString());

      if (matchesCoverageCode) {
        if (!oldestActiveRecord ||
          (record.createdon && (!oldestActiveRecord.createdon || record.createdon < oldestActiveRecord.createdon))) {
          oldestActiveRecord = record;
        }
      }
    });

    return oldestActiveRecord;
  }

  setOperationForLineOfBusiness(lineOfBusiness: LineOfBusinessRecord[], selectedCoverageCodes: number[], policies: any[]): OperationRecord[] {

    const operationRecord: OperationRecord[] = [];
    const existingPolicies = new Set<EntitySetRecord>();
    const hasPolicies = policies?.length > 0;

    if (hasPolicies) {
      policies.forEach(policy => {
        existingPolicies.add({
          er_linesofcoveragecode: policy.er_lineofcoveragecode,
          er_installationcaseid: policy._er_installationcaseid_value,
          er_case_cov_id: policy.er_case_cov_id,
          er_ncsrequestid: policy.er_ncsrequestid
        });
      });
    }

    selectedCoverageCodes.forEach(async (selectedCoverageCode) => {
      const oldestLOB = this.findOldestActiveLOBRecordByCoverageCode(lineOfBusiness, selectedCoverageCode);

      if (this.existsInPolicies(existingPolicies, selectedCoverageCode)) {
        // If both tables(selected coverages and existing policies) have the same coverage code and  mark as 'skip'
        operationRecord.push({
          er_linesofcoveragecode: null,
          hsl_lineofbusinessid: null,
          selectedCoverageCode: selectedCoverageCode,
          hsl_policyid: '',
          operationStatus: OPERATIONS.skip
        });
      } else if (oldestLOB) {
        // If `lineOfBusiness` has the coverage code and `results.entities` doesn't, mark as 'insert'
        operationRecord.push({
          er_linesofcoveragecode: oldestLOB.er_linesofcoveragecode,
          hsl_lineofbusinessid: oldestLOB.hsl_lineofbusinessid,
          selectedCoverageCode: selectedCoverageCode,
          hsl_policyid: '',
          operationStatus: OPERATIONS.insert
        });
      }
    });

    // Mark records as 'delete' where `results.entities` has the  coverage code and `lineOfBusiness` doesn't or
    // if  er_case_cov_id and er_ncsrequestid dont have value
    if (hasPolicies) {
      policies.forEach(policy => {
        let markPolicyAsDelete = false;
        if (!selectedCoverageCodes.includes(policy.er_lineofcoveragecode) && (!policy.er_case_cov_id && !policy.er_ncsrequestid))
          markPolicyAsDelete = true;

        if (markPolicyAsDelete) {
          operationRecord.push({
            er_linesofcoveragecode: null,
            hsl_lineofbusinessid: null,
            selectedCoverageCode: 0,
            hsl_policyid: policy.hsl_policyid,
            operationStatus: OPERATIONS.delete
          });
        }
      });
    }

    return operationRecord;
  }

  existsInPolicies(policies: Set<EntitySetRecord>, selectedCoverageCode: number): boolean {
    for (const policy of policies) {
      if (policy.er_linesofcoveragecode === selectedCoverageCode) {
        return true;
      }
    }
    return false;
  }


  async deletePolicies(deletePolicies: OperationRecord[], gridCtx: any) {
    let errorMessages: string[] = [];

    try {

      const policyIdArray = deletePolicies.map(x => x.hsl_policyid);
      const commaSeparatedPolicyId = policyIdArray.join(', ');
      var request = {
        getMetadata: function () {
          return {
            boundParameter: null,
            parameterTypes: {
              "PolicyIds": {
                typeName: "Edm.String",
                structuralProperty: 1
              }
            },
            operationType: 0, // 0 = Action, 1 = Function
            operationName: 'er_DeletePolicies'
          };
        },
        PolicyIds: commaSeparatedPolicyId
      };

      await Xrm.WebApi.online.execute(request).then(
        function success(response) {
          progressIndicator(false, '');

          if (response.ok) {
            response.json().then(function (data) {
              gridCtx.grid.refresh();
              if (data.Status) {
                const status = JSON.parse(data.Status);

                if (status.result === Status.Failed)
                  displayAlert(MESSAGE.deletePolicyDialogTitle, status.message.split(',').join("\n"), MESSAGE.ok);
              }
            });

          } else {
            console.log(response);
            progressIndicator(false, '');
          }
        },
        function (error) {
          progressIndicator(false, '');
          displayAlert(MESSAGE.deletePolicyDialogTitle, error.messag, MESSAGE.ok);
        }
      );

    } catch (error) {
      progressIndicator(false, '');
      displayAlert(MESSAGE.deletePolicyDialogTitle, errorMessages.reverse().join('\n'), MESSAGE.ok);
    }
  }

  async createPolicies(currentCase: IncidentRecord, recordsToinsert: OperationRecord[], gridCtx: any) {
    let errorMessages: string[] = [];

    recordsToinsert.forEach(async (policy) => {

      const newPolicy = {
        er_branch: currentCase.branchCode,
        er_eligibleemployees: currentCase.eligibleLives,
        hsl_effectivedate: convertToEdmDate(currentCase.requestedEffectiveDate),
        er_renewaldate: convertToEdmDate(currentCase.renewaldate2),
        er_groupsizecode: currentCase.groupsizecode,
        er_teamcode: currentCase.teamcode,
        er_policylength: currentCase.policylength,
        er_lineofcoveragecode: policy.selectedCoverageCode,
        er_fundingtypecode: currentCase.fundingtypecode
      };

      newPolicy[ODATABINDKEYS.hsl_groupid] = currentCase.groupIndividualId ? `/${ENTITY.accounts}(${currentCase.groupIndividualId})` : null;
      newPolicy[ODATABINDKEYS.er_AgencyId] = currentCase.agencyId ? `/${ENTITY.accounts}(${currentCase.agencyId})` : null;
      newPolicy[ODATABINDKEYS.er_BrokerId] = currentCase.agentId ? `/${ENTITY.contacts}(${currentCase.agentId})` : null;
      newPolicy[ODATABINDKEYS.er_DepartmentId] = currentCase.departmentId ? `/${ENTITY.er_departments}(${currentCase.departmentId})` : null;
      newPolicy[ODATABINDKEYS.er_OfficeId] = currentCase.officeId ? `/${ENTITY.er_offices}(${currentCase.officeId})` : null;
      newPolicy[ODATABINDKEYS.er_AccountExecutiveid] = currentCase.accountExecutiveId ? `/${ENTITY.systemusers}(${currentCase.accountExecutiveId})` : null;
      newPolicy[ODATABINDKEYS.er_stateId] = currentCase.stateid ? `/${ENTITY.hsl_states}(${currentCase.stateid})` : null;
      newPolicy[ODATABINDKEYS.er_InsuranceCarrierId] = currentCase.insuranceCarrierId ? `/${ENTITY.accounts}(${currentCase.insuranceCarrierId})` : null;
      newPolicy[ODATABINDKEYS.hsl_opportunityid] = currentCase.originatingOpportunityId ? `/${ENTITY.opportunities}(${currentCase.originatingOpportunityId})` : null;
      newPolicy[ODATABINDKEYS.er_InstallationCaseId] = currentCase.incidentId ? `/${ENTITY.incidents}(${currentCase.incidentId})` : null;
      newPolicy[ODATABINDKEYS.hsl_lineofbusinessid] = policy.hsl_lineofbusinessid ? `/${ENTITY.hsl_lineofbusinesses}(${policy.hsl_lineofbusinessid})` : null;
      newPolicy[ODATABINDKEYS.er_CustomerContactid] = currentCase.customerContact ? `/${ENTITY.contacts}(${currentCase.customerContact})` : null;
      newPolicy[ODATABINDKEYS.er_AssociationId] = currentCase.association ? `/${ENTITY.accounts}(${currentCase.association})` : null
      newPolicy[ODATABINDKEYS.er_cobrokerid] = currentCase.er_cobrokerid ? `/${ENTITY.accounts}(${currentCase.er_cobrokerid})` : null;

      await Xrm.WebApi.createRecord(ENTITY.hsl_policy, newPolicy).then(
        (result) => {
          console.log(result.id);
          gridCtx.grid.refresh();
        },
        (error) => {
          let message = error?.message ? error.message : error;
          if (!errorMessages.includes(message)) {
            errorMessages.push(message);
          }
        }
      );

    });

    if (errorMessages?.length > 0) {
      progressIndicator(false, '');
      displayAlert(MESSAGE.createPolicyDialogTitle, errorMessages.reverse().join('\n'), MESSAGE.ok);
    }
  }
}

class MajorMissingItems {
  loadGridConfig(e: EventContext) {
    const formContext = e.getFormContext();

    return {
      entityName: MISSINGCASEFIELDS.er_casemissingitem,
      allowCreate: true,
      allowUpdate: true,
      batchEdit: true,
      relationship: GRIDOPTION.case_missing_items,
      //createMode: GRIDOPTION.quickcreate,
      pageSize: 5,
      columnSettings: {
        er_missingitem: { width: '700px' },
        er_name: { allowEdit: false }
      },
      createButtonAction: async function (e) {

        await OpenQuickCreateForm(formContext, caseType.Major);
        e.grid.refresh();

      },
      viewSelector: {
        defaultViewId: VIEWS.activeMajorMissingItems,
        systemViewIds: [VIEWS.activeMajorMissingItems, VIEWS.completedMajorMissingItems]
      }
    }
  }
}



class MinorMissingItems {
  async loadGridConfig(e: EventContext) {
    const formContext = e.getFormContext();
    return {
      entityName: MISSINGCASEFIELDS.er_casemissingitem,
      allowCreate: true,
      allowUpdate: true,
      batchEdit: true,
      relationship: GRIDOPTION.case_missing_items,
      //createMode: GRIDOPTION.quickcreate,
      pageSize: 20,
      columnSettings: {
        er_missingitem: { width: '700px' },
        er_name: { allowEdit: false }
      },
      createButtonAction: async function (e) {

        const entityName = formContext.data.entity.getEntityName();
        await OpenQuickCreateForm(formContext, caseType.Minor);
        e.grid.refresh();
      },
      viewSelector: {
        defaultViewId: VIEWS.activeMinorMissingItems,
        systemViewIds: [VIEWS.activeMinorMissingItems, VIEWS.compleedMinorMissingItems]
      }
    }
  }
}


function onAgencyChange(executionContext: Xrm.Events.EventContext) {
  try {
    Xrm.Utility.showProgressIndicator(COMMON_LABELS.loadingMessage);
    filterGroupIndividualLookup(executionContext);
    filterAgentLookup(executionContext);
  }
  catch (error) {
    console.log(error);
  }
  finally {
    Xrm.Utility.closeProgressIndicator();
  }

}

async function filterAgentLookup(executionContext: Xrm.Events.EventContext) {
  const formContext = executionContext.getFormContext();
  const agency = formContext.getAttribute(CASEFIELDS.er_agencyid).getValue();
  const AgentIdLookupControl: Xrm.Controls.LookupControl = formContext.getControl(CASEFIELDS.er_agentid);
  let filterFetchXml;
  let topParent;

  if (agency) {
    const id = agency[0].id.replace(/[{}]/g, '');
    topParent = await getRelatedParentAndLocations(id);
  }

  filterFetchXml = CONFIG.AgencyHierarchyContacts.replace(/{topParent}/g, topParent ?? COMMON_LABELS.dummyGuid);
  filterFetchXml = filterFetchXml.replace(/{unknownAgentId}/g, COMMON_LABELS.UnknownAgentId);
  AgentIdLookupControl?.addCustomView(COMMON_LABELS.agentViewId, ENTITY.contact, COMMON_LABELS.agentViewName, filterFetchXml, CONFIG.AgentLayoutXml, true);

}

function onOfficeChange(executionContext) {
  filterGroupIndividualLookup(executionContext);
}


function filterGroupIndividualLookup(executionContext) {
  const formContext = executionContext.getFormContext();
  const office = formContext.getAttribute(CASEFIELDS.er_officeid).getValue();
  const agency = formContext.getAttribute(CASEFIELDS.er_agencyid).getValue();

  let filterXml = `<filter>
      <condition attribute="er_accounttypechoice" operator="in">
        <value>4</value>
        <value>5</value>
        <value>6</value>
      </condition>`

  let officeId, agencyId;

  if (office) {
    officeId = office[0].id.replace(/[{}]/g, "");

    filterXml += `<filter type="or">
        <condition attribute="er_officeid" operator="eq" value="${officeId}" />
        <condition attribute="er_accounttypechoice" operator="ne" value="4" />
      </filter>`

  }
  if (agency) {
    agencyId = agency[0].id.replace(/[{}]/g, "");

    filterXml += ` <filter type="and">
        <condition attribute="er_currentbroker" operator="eq" value="${agencyId}" />
      </filter>`
  }
  filterXml += `</filter>`;

  const groupIndividualCtrl = formContext.getControl(CASEFIELDS.groupIndividual);

  if (groupIndividualCtrl._customPreSearchHandler) {
    groupIndividualCtrl.removePreSearch(groupIndividualCtrl._customPreSearchHandler);
  }

  const newHandler = function () {
    groupIndividualCtrl.addCustomFilter(filterXml, "account");
  };

  groupIndividualCtrl._customPreSearchHandler = newHandler;

  groupIndividualCtrl.addPreSearch(newHandler);
}

async function OpenQuickCreateForm(formContext: any, type: caseType) {
  let closed = false;
  const entityName = formContext.data.entity.getEntityName();
  const entityId = formContext.data.entity.getId().replace(/[{}]/g, ""); // remove curly braces
  const entityPrimaryName = formContext.getAttribute(INCIDENTFIELDS.title)?.getValue() || "";

  const formParameters: Record<string, any> = {};
  const entityFormOptions: Record<string, any> = {};

  entityFormOptions['entityName'] = MISSINGCASEFIELDS.er_casemissingitem,
    entityFormOptions['useQuickCreateForm'] = true;


  formParameters[MISSINGCASEFIELDS.er_type] = type
  formParameters[MISSINGCASEFIELDS.er_caseid] = entityId;
  formParameters[MISSINGCASEFIELDS.er_caseidname] = entityPrimaryName;
  formParameters[MISSINGCASEFIELDS.er_caseidtype] = entityName;

  await Xrm.Navigation.openForm(entityFormOptions, formParameters).then(
    function success() {
      return true;
    }
  );
}

async function onSubjectChange(executionContext) {
  setBPFBySubject(executionContext, true);
}

async function setBPFBySubject(executionContext: Xrm.Events.EventContext, isSubjectChange = false) {
  const formContext = executionContext.getFormContext();
  if (formContext.ui.getFormType() === XrmEnum.FormType.Update) {
    const subjectValue = formContext.getAttribute(CASEFIELDS.subjectid).getValue();
    const defaultCaseBPFId = BPFIDS.DefaultCase;
    const activeProcess = formContext.data.process.getActiveProcess();
    const activeProcessId = activeProcess?.getId();
    const selectedSubjectId = subjectValue !== null ? subjectValue[0].id.replace(/[{}]/g, "") : null;
    const ismbabstgrouprenewal = formContext.getAttribute(CASEFIELDS.er_ismbabstgrouprenewal)?.getValue();
    const division = formContext.getAttribute(INCIDENTFIELDS.branchCode).getValue();
    let bpfId: string = defaultCaseBPFId;

    if (selectedSubjectId) {
      switch (true) {
        case areGuidsEqual(selectedSubjectId, SUBJECTOPTIONIDS.BORNewCustomer):
        case areGuidsEqual(selectedSubjectId, SUBJECTOPTIONIDS.caseInstallationId):
          bpfId = BPFIDS.CaseInstallation;
          break;

        case (ismbabstgrouprenewal && division === Branchcode.MBA &&
          areGuidsEqual(selectedSubjectId, SUBJECTOPTIONIDS.PolicyRrenewal)):
          bpfId = BPFIDS.MBABSTGroupRenewal;
          break;

        case areGuidsEqual(selectedSubjectId, SUBJECTOPTIONIDS.EligibilityServiceId):
          bpfId = BPFIDS.EligibilityServiceProcess;
          break;

        case areGuidsEqual(selectedSubjectId, SUBJECTOPTIONIDS.OnlineEnrollmentBuildServiceId):
          bpfId = BPFIDS.OnlineEnrollmentBuildServiceProcess;
          break;
      }
      if (activeProcessId == null || !areGuidsEqual(activeProcessId, bpfId)) {
        //  If the firm is Dirty, the setActiveProcess will trigger to prompt the user to save
        //  if we try to call .save() here, there is a good chance we'll get "This form can’t be saved due to a custom setting."
        //  The save error can even happen when we delay with .setTimeout()
        setTimeout(async () => {
          await setActiveProcess(formContext, bpfId, isSubjectChange);
        }, 500);
        return;
      }
    }
  }
}

async function setActiveProcess(formContext, processId, isSubjectChange = false) {
  try {
    await new Promise<boolean>(async (resolve, reject) => {
      await formContext.data.process.setActiveProcess(processId, async () => {

        if (isSubjectChange) {
          //To set Active Process we need to et active process instance too
          const activeProcessInstanceId = await getActiveProcessInstance(formContext, processId);
          if (activeProcessInstanceId) {
            await formContext.data.process.setActiveProcessInstance(activeProcessInstanceId, async () => {
              console.log(activeProcessInstanceId);
            });
            resolve(true);
          }
        }
      }, (error) => {
        reject(new Error(error.message));
      });
    });

  } catch (error) {
    console.log(error.message);
  }
}

async function getActiveProcessInstance(formContext, processId) {
  return await new Promise(async (resolve, reject) => {
    await formContext.data.process.getProcessInstances((processInstances) => {
      if (processInstances != null) {
        for (let key in processInstances) {
          if (processInstances.hasOwnProperty(key)) {
            let instance = processInstances[key];
            if (areGuidsEqual(instance.ProcessDefinitionID, processId)) {
              resolve(instance.ProcessInstanceID);
              return;
            }
          }
        }
      }
      resolve(null); // Resolve with null if no matching instance is found
    }, (error) => {
      reject(error);
    });
  });
}

async function onSendMIChange(executionContext: Xrm.Events.EventContext) {
  const formContext = executionContext.getFormContext();
  const agentLookupValue = formContext.getAttribute(CASEFIELDS.er_agentid)?.getValue();
  const sendMIValue = formContext.getAttribute(CASEFIELDS.er_sendmiautomatically)?.getValue();
  let showAlert = !agentLookupValue && sendMIValue;
  if (agentLookupValue && sendMIValue && !showAlert) {
    const agent = await Xrm.WebApi.retrieveRecord(ENTITY.contact, agentLookupValue[0].id, `?$select=emailaddress1`);
    showAlert = !agent.emailaddress1;
  }
  if (showAlert) {
    const alertStrings = { confirmButtonLabel: 'Ok', text: MESSAGE.missingAgentOrEmail, title: '' };
    const alertOptions = { height: 200, width: 625 };
    Xrm.Navigation.openAlertDialog(alertStrings, alertOptions).then(
      function success(result) {
        console.log("Alert dialog closed");
        formContext.getAttribute(CASEFIELDS.er_sendmiautomatically).setValue(false);
      },
      function (error) {
        console.log(error.message);
      }
    );
  }
}


const casePoliciesConfig = new CasePoliciesConfig();
const majorMissingItems = new MajorMissingItems();
const minorMissingItems = new MinorMissingItems();
export { casePoliciesConfig, majorMissingItems, minorMissingItems };
