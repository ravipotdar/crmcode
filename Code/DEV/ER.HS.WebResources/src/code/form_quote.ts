import EventContext = Xrm.Events.EventContext;
import { displayAlert, addHoursToDate, setAnnualRevenueRequired } from "./common";
import xrm = Xrm;

interface Lookup {
  entityType: string;
  id: string;
  name: string;
}

interface IOpportunityDetails {
  opportunityId: string;
  logicalName: { value: string };
  opportunityName: { value: string };
  owner: Lookup;
  customer: Lookup;
  er_agencyaccount: Lookup;
  er_primaryagent: Lookup;
  er_state: Lookup;
  er_effectivedate: { value: Date };
  er_quotedlives: { value: number };
  er_datereceived: { value: Date };
  er_branchcode: { value: string };
  er_quotedatereceived: Date;
}

interface IRequoteExtended {
  reason: string | null;
  requoteNumber: number | null,
  incomingRfpDate: Date | null
}

const MESSAGES = {
  retrieveOpportunity: 'Retrieve Opportunity',
  retrieveOpportunityError: `Error retrieving opportunity record: `,
  exception: 'Exception',
  ok: 'OK',
  requote: 'Requote',
  clone: 'Clone',
  reQuoteError: `Error while requote: `,
  cloneQuoteError: `Error while clone: `,
  inProgress: 'Requote in progress...',
  toolbar: 'Toolbar',
  quickcreate: 'quickcreate',
  opportunity_quotes: 'opportunity_quotes',
  EntityType: 'entityType',
  AcceptQuoteErrorMsg: "Quotes may not be marked as Accepted if the Coverage Sold is not filled in. Please update the quote(s) that are missing the Coverage Sold and try again.",
  AcceptQuoteException: 'An error occurred while accepting quotes: ',
  NoStatusReason: "No status codes found.",
  RetrieveRequoteNumbersError: "Error retrieving requote numbers:",
  updateQuotes: 'Update',
  dataValidation: ' Data Validation',
  noFieldPopulated: 'The Bulk Update Quotes automation only runs if there is at least one Quote field to be updated.  Update at least one of the Quote fields and try again, or set the Bulk Update Quotes toggle back to No.',
  noQuoteTitle: 'Select Quote(s)',
  noQuoteMessage: 'Please select atleaset one quote to run the bulk update quotes automation.',
  bulkUpdateTitle: 'Quote Bulk Update',
  bulkUpdateMessage: 'To Bulk Update Quotes, you must set the Bulk Update Quotes toggle on the form to Yes and set at least one Quote field to be updated first.',
  requiredFieldMessage: 'Required fields must be filled in.',
  required: 'required',
  none: 'none'
};

const QUOTEFIELDS = {
  Name: "name",
  CarrierIdValue: "_er_carrierid_value",
  Description: "description",
  EffectiveDate: "er_effectivedate",
  FundingQuotedCode: "er_fundingquotedcode",
  LinesOfCoverageCode: "er_linesofcoveragecode",
  QuoteTypeCode: "er_quotetypecode",
  QuotedLives: "er_quotedlives",
  RevisionNumber: "revisionnumber",
  StateCode: "statecode",
  StatusCode: "statuscode",
  DueDateFromCarrier: 'er_duedatefromcarrier',
  ResponseFromCarrierOn: 'er_responsefromcarrieron',
  Opportunity: 'opportunityid',
  Carrier: 'er_carrierid',
  QuoteSource: 'er_quotesourcecode',
  QuoteFundingRequested: 'er_fundingquotedcode',
  IncomingRFP: 'er_receivedon',
  SentToCarrier: 'er_senttocarrieron',
  DueDateToCarrier: 'er_duedatefromcarrier',
  VendorRequest: 'er_vendorrequest',
  OurSourceVendor: 'er_outsourcevendorcode',
  DueDateFromVendor: 'er_duedatefromvendor',
  DueDateToAE: 'er_duedatetoaccountexecutive',
  DueDateToAgent: 'er_duedatetoagent',
  ReceivedOn: 'er_receivedon'
};

const CSSCLASSES = {
  dueRecord: 'dueRecord',
  lateRecord: 'lateRecord',
  showBulkUpdate: 'showBulkUpdate',
  hideBulkUpdate: 'hideBulkUpdate'

}

const CLONEFIELDS = {
  Er_carrierid: "er_carrierid",
  Er_receivedon: 'er_receivedon',
  Customerid: "customerid",
  Opportunityid: "opportunityid",
  Er_agencyaccountid: "er_agencyaccountid",
  Er_primaryagentid: "er_primaryagentid",
  Er_divisioncode: "er_divisioncode",
  Er_stateid: "er_stateid",
  Id: "id"
}


// Define constants for @odata.bind keys
const ODATABINDKEYS = {
  CustomerAccount: "customerid_account@odata.bind",
  CustomerContact: "customerid_contact@odata.bind",
  OwnerTeam: "ownerid@odata.bind",
  OwnerUser: "ownerid@odata.bind",
  Opportunity: "opportunityid@odata.bind",
  AgencyAccount: "er_agencyaccountid@odata.bind",
  PrimaryAgent: "er_primaryagentid@odata.bind",
  State: "er_stateid@odata.bind",
  Carrier: "er_carrierid@odata.bind",
  ParentQuote: "er_parentquote@odata.bind"
};
const OPPORTUNITYFIELDS = {
  Name: "name",
  DateReceived: "er_datereceived",
  AgencyValue: "_er_agency_value",
  ParentContactValue: "_parentcontactid_value",
  OwnerValue: "_ownerid_value",
  CustomerValue: "_customerid_value",
  EffectiveDate: "hsl_plannedeffectivedate",
  StateValue: "_er_stateid_value",
  QuotedLives: "er_numeeeligible",
  BranchCode: "er_branchcode",
  Er_clientacceptedcode: "er_clientacceptedcode",


  Er_isbulkupdatequotes: 'er_isbulkupdatequotes',
  er_quotesourcecode: 'er_quotesourcecode',
  er_quotefundingrequestedcode: 'er_quotefundingrequestedcode',
  er_quotetypecode: 'er_quotetypecode',
  er_quotedatereceived: 'er_quotedatereceived',
  er_quotestatusreasoncode: 'er_quotestatusreasoncode',
  er_quotedatesenttocarrier: 'er_quotedatesenttocarrier',
  er_quoteduedatefromcarrier: 'er_quoteduedatefromcarrier',
  er_quotevendorrequestcode: 'er_quotevendorrequestcode',
  er_quoteoutsourcevendorcode: 'er_quoteoutsourcevendorcode',
  er_quoteduedatefromvendor: 'er_quoteduedatefromvendor',
  er_quoteduedatetoaccountexecutive: 'er_quoteduedatetoaccountexecutive',
  er_quoteduedatetoagency: 'er_quoteduedatetoagency'
};
const ENTITY = {
  quote: 'quote',
  quotes: 'quotes',
  account: 'account',
  accounts: 'accounts',
  contacts: 'contacts',
  teams: 'teams',
  team: 'team',
  systemusers: 'systemusers',
  opportunities: 'opportunities',
  hsl_states: 'hsl_states',
  opportunity: 'opportunity'
}
const SUFFIXES = {
  DynamicsCRM: "@Microsoft.Dynamics.CRM.lookuplogicalname",
  ODataCommunity: "@OData.Community.Display.V1.FormattedValue"
};

const VIEWS = {
  quote: '61a4c932-d775-e211-b420-00155d806600',
  quoteLookup: '3693a5c7-a455-f011-877a-7ced8d21b8eb'
}

const FILTERS = {
  accountType: `<filter type="and">
                  <condition attribute="statecode" operator="eq" value="0"/>
                  <condition attribute="er_accounttypechoice" operator="in"><value>7</value><value>8</value>
                  </condition>
                </filter>`,
  getStatusQuery: '?$select=quoteid,statuscode&$filter=_opportunityid_value eq',
}

const PICKLISTS = {
  StatusCode: {
    Requote: 122210007,
    New: 1
  },
  StateCode: {
    Draft: 0
  },
  QuoteStatusCode: {
    Accepted: 122210001
  }
}
const OPPORTNITY_FIELD = {
  Division: "er_branchcode", //MBA 52
  OpportunityType: "hsl_opportunitytypecode", //Individual - 122210003 - Medicare -122210004
  AnnualRevenue: 'hsl_annualincome'
}
enum DIVISION {
  EmersonRogers = 51,
  Mba = 52
}

const BPFIDS = {
  EROpportunitySalesProcessId: "cfc36f6a-7427-f011-8c4e-000d3a310c66"
}
const FORMID = {
  QuoteQuickCreateFormId: '04110678-9b68-f011-bec2-6045bded4dba'
}
enum OPPORTUNITYTYPE {
  EmployerGroup = 122210001,
  Individual = 122210003,
  Medicare = 122210004,
  NewBusiness = 864630000,
  Renewal = 864630001
}
class OpportunityQuotesConfig {

  async loadGridConfig(e: EventContext) {

    const formContext = e.getFormContext();

    const opportunityId = formContext.data.entity.getId().replace(/[{}]/g, "");
    const logicalName = formContext.data.entity.getEntityName();

    return {
      view: VIEWS.quote,
      allowCreate: true,
      allowUpdate: true,
      allowDelete: false,
      pageSize: 250,
      batchEdit: true,
      clientSideOperations: true,
      crossPageSelection: true,// this flag need to be true for paging - next page
      createLocation: MESSAGES.toolbar,
      selectionMode: 2,
      relationship: MESSAGES.opportunity_quotes,
      columnSettings: {
        er_linesofcoveragecode: {
          allowEdit: false
        },
        er_requestedoutputfromvendor: {
          allowEdit: false
        },
        er_linesofcoveragesoldcode: {
          allowEdit: false
        },
        statuscode: {
          allowEdit: false
        },
        er_requotenumber: {
          allowEdit: false
        },
        er_carrierid:
        {
          lookupOptions: {
            defaultTarget: ENTITY.account,
            defaultViewId: VIEWS.quoteLookup,
            availableViewIds: [VIEWS.quoteLookup],
            showNewButton: false,
            disableViewPicker: false,
            disableQuickFind: false,
            additionalFilterXml: FILTERS.accountType
          }
        },
      },
      configureClasses: {
        field: [QUOTEFIELDS.DueDateFromCarrier, QUOTEFIELDS.ResponseFromCarrierOn],
        callback: (ctx) => {

          const today = new Date();
          today.setHours(0, 0, 0, 0);
          const CarrierDueDate = ctx.entity.get(QUOTEFIELDS.DueDateFromCarrier);
          const CarrierResponseDate = ctx.entity.get(QUOTEFIELDS.ResponseFromCarrierOn);

          ctx.entity.setClass(CSSCLASSES.dueRecord, false);
          ctx.entity.setClass(CSSCLASSES.lateRecord, false);

          if (CarrierDueDate && !CarrierResponseDate && CarrierDueDate < today) {
            ctx.entity.setClass(CSSCLASSES.dueRecord, true);
          } else if (CarrierDueDate && CarrierResponseDate && CarrierDueDate < CarrierResponseDate) {
            ctx.entity.setClass(CSSCLASSES.lateRecord, true);
          }
        }
      },
      customCss: '.lateRecord { background-color: #FFA500 !important; } .dueRecord { background-color: #fb0c0cff !important; } .showBulkUpdate {display:block} .hideBulkUpdate {display:none !important }',
      createButtonAction: async (gridCtx: any) => {

        const entityFormOptions: Record<string, any> = {};
        entityFormOptions['useQuickCreateForm'] = true;
        entityFormOptions['entityName'] = ENTITY.quote;
        entityFormOptions['formId'] = FORMID.QuoteQuickCreateFormId;
        entityFormOptions['createFromEntity'] = { entityType: ENTITY.opportunity, id: opportunityId, name: "" };
        await Xrm.Navigation.openForm(entityFormOptions, {}).then(
          async (success) => {
            gridCtx.grid.refresh();
            await formContext.data.refresh(true).then((result) => {
              console.log('Refresh After Quote Create of Quote - done');
            }, (e) => {
              console.log(`Refresh After Quote Create of Quote - failed ${e}`);
            });
            const quoteAcceptedExists = await this.anyQuoteAccepted(e);
            if (quoteAcceptedExists === true) {
              setAnnualRevenueRequired(formContext, quoteAcceptedExists);
            }
            console.log(success);
          },
          function (error) {
            console.log(error);
          });

      },
      toolbarCommands: [
        {
          text: MESSAGES.clone,
          name: MESSAGES.clone,
          textWidth: 8,
          click: async (ctx: any) => {
            let selectedIds = ctx.grid.getSelectionIds();
            for (let i = 0; i < selectedIds.length; i++) {
              const quoteId = selectedIds[i];
              if (quoteId) {
                await this.cloneRecords(quoteId, ENTITY.quote);
              }
            }
            ctx.grid.refresh();
            await formContext.data.refresh(true);
          }
        },
        {
          text: MESSAGES.requote,
          name: MESSAGES.requote,
          textWidth: 8,
          click: async (ctx: any) => {

            const opportunityDetails = await this.getOpportunityDetails(logicalName, opportunityId);
            const reasons = await this.getQuoteStatusReasons(ENTITY.quote, QUOTEFIELDS.StatusCode);
            let selectedIds = ctx.grid.getSelectionIds();

            if (selectedIds.length === 0)
              return;

            const requoteNumber = await this.getMaxRequoteNumber(opportunityId);
            const requoteExtended = await this.showRequotePrompt(reasons, requoteNumber, opportunityDetails.er_quotedatereceived);

            if (!requoteExtended.requoteNumber || !requoteExtended.reason || !requoteExtended.incomingRfpDate)
              return;

            for (let i = 0; i < selectedIds.length; i++) {
              const quoteId = selectedIds[i];
              if (quoteId) {
                await this.requoteRecords(quoteId, opportunityDetails, requoteExtended);
              }
            }
            ctx.grid.refresh();
            await formContext.data.refresh(true);
          }
        },
        {
          text: MESSAGES.updateQuotes,
          name: MESSAGES.updateQuotes,
          click: async (ctx: any) => {
            const isBulkUpdateOn = formContext.getAttribute(OPPORTUNITYFIELDS.Er_isbulkupdatequotes).getValue();
            if (!isBulkUpdateOn) {
              displayAlert(MESSAGES.bulkUpdateTitle, MESSAGES.bulkUpdateMessage, MESSAGES.ok);
              return;
            }
            else if (!(formContext.getAttribute(OPPORTUNITYFIELDS.er_quotesourcecode)?.getValue() ||
              formContext.getAttribute(OPPORTUNITYFIELDS.er_quotefundingrequestedcode)?.getValue() ||
              formContext.getAttribute(OPPORTUNITYFIELDS.er_quotetypecode)?.getValue() ||
              formContext.getAttribute(OPPORTUNITYFIELDS.er_quotedatereceived)?.getValue() ||
              formContext.getAttribute(OPPORTUNITYFIELDS.er_quotestatusreasoncode)?.getValue() ||
              formContext.getAttribute(OPPORTUNITYFIELDS.er_quotedatesenttocarrier)?.getValue() ||
              formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatefromcarrier)?.getValue() ||
              formContext.getAttribute(OPPORTUNITYFIELDS.er_quotevendorrequestcode)?.getValue() ||
              formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteoutsourcevendorcode)?.getValue() ||
              formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatefromvendor)?.getValue() ||
              formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatetoaccountexecutive)?.getValue() ||
              formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatetoagency)?.getValue())) {

              displayAlert(MESSAGES.dataValidation, MESSAGES.noFieldPopulated, MESSAGES.ok);
              return;
            }

            let selectedIds = ctx.grid.getSelectionIds();

            if (selectedIds.length === 0) {
              displayAlert(MESSAGES.noQuoteTitle, MESSAGES.noQuoteMessage, MESSAGES.ok);
              return;
            }

            this.progressIndicator(true);

            try {

              for (let i = 0; i < selectedIds.length; i++) {
                const quoteId = selectedIds[i];
                await this.updateQuote(formContext, quoteId);

              }
              ctx.grid.refresh();
              await this.clearValuesAndSaveOpportunity(formContext);
              this.progressIndicator(false);
              await formContext.data.refresh(true);
              //clear values
            }
            catch (error) {
              this.progressIndicator(false);
              const errorMessage = this.getInnerException(error);
              displayAlert(MESSAGES.exception, (MESSAGES.reQuoteError + errorMessage), MESSAGES.ok);
            }


          },
        },

      ]
    };
  }

  async updateQuote(formContext, id) {

    const record: { [key: string]: any } = {};

    if (formContext.getAttribute(OPPORTUNITYFIELDS.er_quotesourcecode)?.getValue())
      record[QUOTEFIELDS.QuoteSource] = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotesourcecode).getValue();
    if (formContext.getAttribute(OPPORTUNITYFIELDS.er_quotefundingrequestedcode)?.getValue())
      record[QUOTEFIELDS.FundingQuotedCode] = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotefundingrequestedcode)?.getValue();
    if (formContext.getAttribute(OPPORTUNITYFIELDS.er_quotetypecode)?.getValue())
      record[QUOTEFIELDS.QuoteTypeCode] = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotetypecode).getValue();
    if (formContext.getAttribute(OPPORTUNITYFIELDS.er_quotedatereceived)?.getValue())
      record[QUOTEFIELDS.IncomingRFP] = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotedatereceived).getValue();
    if (formContext.getAttribute(OPPORTUNITYFIELDS.er_quotestatusreasoncode)?.getValue())
      record[QUOTEFIELDS.StatusCode] = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotestatusreasoncode).getValue();
    if (formContext.getAttribute(OPPORTUNITYFIELDS.er_quotedatesenttocarrier)?.getValue())
      record[QUOTEFIELDS.SentToCarrier] = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotedatesenttocarrier).getValue();
    if (formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatefromcarrier)?.getValue())
      record[QUOTEFIELDS.DueDateFromCarrier] = formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatefromcarrier).getValue();
    if (formContext.getAttribute(OPPORTUNITYFIELDS.er_quotevendorrequestcode)?.getValue())
      record[QUOTEFIELDS.VendorRequest] = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotevendorrequestcode).getValue();
    if (formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteoutsourcevendorcode)?.getValue())
      record[QUOTEFIELDS.OurSourceVendor] = formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteoutsourcevendorcode).getValue();
    if (formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatefromvendor)?.getValue())
      record[QUOTEFIELDS.DueDateFromVendor] = formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatefromvendor).getValue();
    if (formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatetoaccountexecutive)?.getValue())
      record[QUOTEFIELDS.DueDateToAE] = formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatetoaccountexecutive).getValue()
    if (formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatetoagency)?.getValue())
      record[QUOTEFIELDS.DueDateToAgent] = formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatetoagency).getValue()


    await xrm.WebApi.updateRecord(ENTITY.quote, id, record);
  }

  async clearValuesAndSaveOpportunity(formContext) {
    formContext.getAttribute(OPPORTUNITYFIELDS.er_quotesourcecode)?.setValue(null)
    formContext.getAttribute(OPPORTUNITYFIELDS.er_quotefundingrequestedcode)?.setValue(null)
    formContext.getAttribute(OPPORTUNITYFIELDS.er_quotetypecode)?.setValue(null)
    formContext.getAttribute(OPPORTUNITYFIELDS.er_quotedatereceived)?.setValue(null)
    formContext.getAttribute(OPPORTUNITYFIELDS.er_quotestatusreasoncode)?.setValue(null)
    formContext.getAttribute(OPPORTUNITYFIELDS.er_quotedatesenttocarrier)?.setValue(null)
    formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatefromcarrier)?.setValue(null)
    formContext.getAttribute(OPPORTUNITYFIELDS.er_quotevendorrequestcode)?.setValue(null)
    formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteoutsourcevendorcode)?.setValue(null)
    formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatefromvendor)?.setValue(null)
    formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatetoaccountexecutive)?.setValue(null)
    formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatetoagency)?.setValue(null)

    formContext.getAttribute(OPPORTUNITYFIELDS.Er_isbulkupdatequotes).setValue(false);

    formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteoutsourcevendorcode)?.setRequiredLevel('none');
    formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatefromvendor)?.setRequiredLevel('none');

    formContext.getControl(OPPORTUNITYFIELDS.er_quoteoutsourcevendorcode)?.setDisabled(true);
    formContext.getControl(OPPORTUNITYFIELDS.er_quoteduedatefromvendor)?.setDisabled(true);

    await formContext.data.save();
  }

  async anyQuoteAccepted(executionContext: any) {

    const formContext = executionContext.getFormContext();
    const recordId = formContext.data.entity.getId();

    if (!recordId)
      return false;

    const opportunityId = recordId.replace(/[{}]/g, "");
    const queryOptions = `${FILTERS.getStatusQuery} '${opportunityId}'`;
    const results = await Xrm.WebApi.retrieveMultipleRecords(ENTITY.quote, queryOptions);
    const hasAccepted = results.entities.some(result => result.statuscode === PICKLISTS.QuoteStatusCode.Accepted);

    return hasAccepted;
  }

  async getOpportunityDetails(logicalName: string, opportunityId: string): Promise<IOpportunityDetails> {

    try {

      const opportunitySelectQuery = Object.values(OPPORTUNITYFIELDS).join(",");
      const result = await Xrm.WebApi.retrieveRecord(logicalName, opportunityId, `?$select=${opportunitySelectQuery}`);

      const opportunityDetails: IOpportunityDetails = {
        opportunityId: opportunityId,
        logicalName: { value: logicalName },
        opportunityName: { value: result[OPPORTUNITYFIELDS.Name] },
        owner: {
          entityType: result[OPPORTUNITYFIELDS.OwnerValue + SUFFIXES.DynamicsCRM],
          id: result[OPPORTUNITYFIELDS.OwnerValue],
          name: result[OPPORTUNITYFIELDS.OwnerValue + SUFFIXES.ODataCommunity]
        },
        customer: {
          entityType: result[OPPORTUNITYFIELDS.CustomerValue + SUFFIXES.DynamicsCRM],
          id: result[OPPORTUNITYFIELDS.CustomerValue],
          name: result[OPPORTUNITYFIELDS.CustomerValue + SUFFIXES.ODataCommunity]
        },
        er_agencyaccount: {
          entityType: result[OPPORTUNITYFIELDS.AgencyValue + SUFFIXES.DynamicsCRM],
          id: result[OPPORTUNITYFIELDS.AgencyValue],
          name: result[OPPORTUNITYFIELDS.AgencyValue + SUFFIXES.ODataCommunity]
        },
        er_primaryagent: {
          entityType: result[OPPORTUNITYFIELDS.ParentContactValue + SUFFIXES.DynamicsCRM],
          id: result[OPPORTUNITYFIELDS.ParentContactValue],
          name: result[OPPORTUNITYFIELDS.ParentContactValue + SUFFIXES.ODataCommunity]
        },
        er_state: {
          entityType: result[OPPORTUNITYFIELDS.StateValue + SUFFIXES.DynamicsCRM],
          id: result[OPPORTUNITYFIELDS.StateValue],
          name: result[OPPORTUNITYFIELDS.StateValue + SUFFIXES.ODataCommunity]
        },
        er_effectivedate: {
          value: result[OPPORTUNITYFIELDS.EffectiveDate] ? new Date(result[OPPORTUNITYFIELDS.EffectiveDate]) : null
        },
        er_quotedlives: { value: result[OPPORTUNITYFIELDS.QuotedLives] },
        er_branchcode: { value: result[OPPORTUNITYFIELDS.BranchCode] },
        er_datereceived: {
          value: result[OPPORTUNITYFIELDS.DateReceived] ? new Date(result[OPPORTUNITYFIELDS.DateReceived]) : null
        },
        er_quotedatereceived: result[OPPORTUNITYFIELDS.er_quotedatereceived]
      };

      return opportunityDetails;

    } catch (error) {
      const errorMessage = error?.title + this.getInnerException(error);
      displayAlert(MESSAGES.retrieveOpportunity, (MESSAGES.retrieveOpportunityError + errorMessage), MESSAGES.ok);
    }
  }

  async requoteRecords(quoteId: string, opportunityDetails: IOpportunityDetails, requoteExtended: IRequoteExtended): Promise<void> {
    try {

      this.progressIndicator(true);
      const quoteSelectQuery = Object.values(QUOTEFIELDS).join(",");

      await Xrm.WebApi.retrieveRecord(ENTITY.quote, quoteId, `?$select=${quoteSelectQuery}`).then(
        async (result) => {

          const erCarrierId = result[QUOTEFIELDS.CarrierIdValue];
          const record: { [key: string]: any } = {
            [QUOTEFIELDS.Name]: this.updateRequoteName(result[QUOTEFIELDS.Name], requoteExtended.requoteNumber),
            [QUOTEFIELDS.LinesOfCoverageCode]: result[QUOTEFIELDS.LinesOfCoverageCode],
            [QUOTEFIELDS.FundingQuotedCode]: result[QUOTEFIELDS.FundingQuotedCode],
            [QUOTEFIELDS.QuoteTypeCode]: result[QUOTEFIELDS.QuoteTypeCode],
            [QUOTEFIELDS.StateCode]: PICKLISTS.StateCode.Draft,
            [QUOTEFIELDS.StatusCode]: PICKLISTS.StatusCode.New,
            [QUOTEFIELDS.Description]: result[QUOTEFIELDS.Description],
            [QUOTEFIELDS.ReceivedOn]: addHoursToDate(requoteExtended.incomingRfpDate, 12),
            er_effectivedate: this.convertToEdmDate(opportunityDetails.er_effectivedate.value),
            er_quotedlives: opportunityDetails.er_quotedlives.value,
            er_divisioncode: opportunityDetails.er_branchcode.value,
            er_isrequote: false,
            er_requotenumber: requoteExtended.requoteNumber
          };

          if (opportunityDetails.customer.entityType === ENTITY.account) {
            record[ODATABINDKEYS.CustomerAccount] = opportunityDetails.customer.id ? `/${ENTITY.accounts}(${opportunityDetails.customer.id})` : null;
          } else {
            record[ODATABINDKEYS.CustomerContact] = opportunityDetails.customer.id ? `/${ENTITY.contacts}(${opportunityDetails.customer.id})` : null;
          }

          record[ODATABINDKEYS.Opportunity] = opportunityDetails.opportunityId ? `/${ENTITY.opportunities}(${opportunityDetails.opportunityId})` : null;
          record[ODATABINDKEYS.AgencyAccount] = opportunityDetails.er_agencyaccount.id ? `/${ENTITY.accounts}(${opportunityDetails.er_agencyaccount.id})` : null;
          record[ODATABINDKEYS.PrimaryAgent] = opportunityDetails.er_primaryagent.id ? `/${ENTITY.contacts}(${opportunityDetails.er_primaryagent.id})` : null;
          record[ODATABINDKEYS.State] = opportunityDetails.er_state.id ? `/${ENTITY.hsl_states}(${opportunityDetails.er_state.id})` : null;
          record[ODATABINDKEYS.Carrier] = erCarrierId ? `/${ENTITY.accounts}(${erCarrierId})` : null;
          record[ODATABINDKEYS.ParentQuote] = `/${ENTITY.quotes}(${quoteId})`;

          await Xrm.WebApi.createRecord(ENTITY.quote, record).then(
            async (result) => {
              await this.updateExistingQuoteStatus(quoteId, requoteExtended.reason);
              this.progressIndicator(false);
            },
            async (error) => {
              this.progressIndicator(false);
              const errorMessage = this.getInnerException(error);
              displayAlert(MESSAGES.requote, (MESSAGES.reQuoteError + errorMessage), MESSAGES.ok);
            }
          );
        },

        async (error) => {
          this.progressIndicator(false);
          const errorMessage = this.getInnerException(error);
          displayAlert(MESSAGES.requote, (MESSAGES.reQuoteError + errorMessage), MESSAGES.ok);
        }
      );
    } catch (error) {
      this.progressIndicator(false);
      const errorMessage = this.getInnerException(error);
      displayAlert(MESSAGES.exception, (MESSAGES.reQuoteError + errorMessage), MESSAGES.ok);
    }
  }

  async updateExistingQuoteStatus(quoteId: string, requoteReason: string) {

    const record: { [key: string]: any } = {
      [QUOTEFIELDS.StateCode]: PICKLISTS.StateCode.Draft,
      [QUOTEFIELDS.StatusCode]: PICKLISTS.StatusCode.Requote,
      er_requotereasoncode: requoteReason,
      er_isrequote: true,
    };

    await Xrm.WebApi.updateRecord(ENTITY.quote, quoteId, record);
  }

  async cloneRecords(quoteId: string, enityName: string) {

    try {

      const includeQuoteColumns = new Set(
        [
          QUOTEFIELDS.Name,
          CLONEFIELDS.Er_carrierid,
          QUOTEFIELDS.FundingQuotedCode,
          QUOTEFIELDS.QuoteTypeCode,
          QUOTEFIELDS.LinesOfCoverageCode,
          QUOTEFIELDS.EffectiveDate,
          QUOTEFIELDS.QuotedLives,
          CLONEFIELDS.Er_receivedon,
          CLONEFIELDS.Customerid,
          CLONEFIELDS.Opportunityid,
          CLONEFIELDS.Er_agencyaccountid,
          CLONEFIELDS.Er_primaryagentid,
          CLONEFIELDS.Er_divisioncode,
          CLONEFIELDS.Er_stateid
        ]);

      //@ts-ignore
      await Hsl.Cloning.cloneTree({
        target: { entityType: enityName, id: quoteId },

        onCloneCreating: {
          quote: async function (ctx) {
            let clone = ctx.cloneRecord;
            Object.keys(clone).forEach(function (attr) {
              if (attr != MESSAGES.EntityType && attr != CLONEFIELDS.Id) {
                if (!includeQuoteColumns.has(attr)) delete clone[attr];
              }

              if (attr === QUOTEFIELDS.Name && !clone[attr].includes(MESSAGES.clone)) {
                clone[attr] = clone[attr] + ` - ${MESSAGES.clone}`;
              }

            });
          }
        },
        onSuccess: async function (ctx) {
          if (ctx.success && ctx.primaryClone) {
            ctx.disableDefaultDialog();
          }
        }
      });
    }
    catch (error) {
      const errorMessage = this.getInnerException(error);
      displayAlert(MESSAGES.clone, (MESSAGES.cloneQuoteError + errorMessage), MESSAGES.ok);
    }
  }


  getInnerException(error: any) {
    const innerExceptionRegex = /InnerException\s*:\s*(.*?)\s*---/;
    const match = error?.message?.match(innerExceptionRegex);
    const errorTitle = error?.title;

    if (match && match[1]) {
      return errorTitle + match[1]
    }
    return errorTitle + error?.message?.trim();
  }

  convertToEdmDate(datetimeStr: Date | string | null | undefined): string | null {
    if (!datetimeStr) {
      return null;
    }
    const dateObj = new Date(datetimeStr);
    const year = dateObj.getUTCFullYear();
    const month = String(dateObj.getUTCMonth() + 1).padStart(2, '0');
    const day = String(dateObj.getUTCDate()).padStart(2, '0');
    return `${year}-${month}-${day}`; // Format as 'YYYY-MM-DD' to get valid Edm.Date.
  }

  progressIndicator(isShow: boolean) {
    if (isShow)
      Xrm.Utility.showProgressIndicator(MESSAGES.inProgress);
    else
      Xrm.Utility.closeProgressIndicator();
  }

  async getQuoteStatusReasons(entityName: string, attributeName: string) {

    const fetchXML =
      `<fetch>
          <entity name="stringmap">
              <attribute name="attributevalue" />
              <attribute name="value" />
              <filter>
                  <condition attribute="objecttypecode" operator="eq" value="1084" />
                  <condition attribute="attributename" operator="eq" value="er_requotereasoncode" />
              </filter>
          </entity>
      </fetch>`;

    const encodedFetchXML = encodeURIComponent(fetchXML);

    try {
      const response = await Xrm.WebApi.retrieveMultipleRecords("stringmap", `?fetchXml=${encodedFetchXML}`);

      if (response.entities && response.entities.length > 0) {

        const statusCodes = response.entities.map(entity => ({
          code: entity.attributevalue,
          label: entity.value
        }));

        return statusCodes;
      } else {
        displayAlert(MESSAGES.requote, (MESSAGES.reQuoteError + MESSAGES.NoStatusReason), MESSAGES.ok);
        return [];
      }
    } catch (error) {
      displayAlert(MESSAGES.requote, (MESSAGES.reQuoteError + (error.message ?? error)), MESSAGES.ok);
      return [];
    }
  }

  async getMaxRequoteNumber(opportunityId: string): Promise<number> {
    try {

      const query = `?$select=quoteid,er_requotenumber&$filter=_opportunityid_value eq ${opportunityId}`;

      const response = await Xrm.WebApi.retrieveMultipleRecords("quote", query);

      if (response.entities.length === 0) {
        return 0;
      }

      const maxRequoteNumber = response.entities.reduce((max, quote) => {
        const requoteNumber = quote.er_requotenumber;
        return requoteNumber > max ? requoteNumber : max;
      }, Number.NEGATIVE_INFINITY);

      return maxRequoteNumber ?? 0;

    } catch (error) {
      displayAlert(MESSAGES.requote, (MESSAGES.RetrieveRequoteNumbersError + (error.message ?? error)), MESSAGES.ok);
      return 0;
    }
  }


  async showRequotePrompt(requoteReasons: { code: string; label: string; }[], requoteNumber: number, quotedatereceived: Date): Promise<IRequoteExtended> {

    return new Promise((resolve) => {
      const overlay = document.createElement('div');
      overlay.style.position = 'fixed';
      overlay.style.top = '0';
      overlay.style.left = '0';
      overlay.style.width = '100%';
      overlay.style.height = '100%';
      overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
      overlay.style.zIndex = '999';

      const dialog = document.createElement('div');
      dialog.style.width = '300px';
      dialog.style.height = '350px';
      dialog.style.position = 'fixed';
      dialog.style.left = '50%';
      dialog.style.top = '50%';
      dialog.style.transform = 'translate(-50%, -50%)';
      dialog.style.backgroundColor = '#fff';
      dialog.style.boxShadow = '0 0 15px rgba(0,0,0,0.2)';
      dialog.style.padding = '20px';
      dialog.style.boxSizing = 'border-box';
      dialog.style.zIndex = '1000';

      const title = document.createElement('h3');
      title.textContent = 'Requote Options';
      title.style.marginTop = '0';


      const statusReasonLabel = document.createElement('label');
      statusReasonLabel.textContent = 'Requote Reason';
      statusReasonLabel.style.display = 'block';
      statusReasonLabel.style.marginTop = '5px';
      statusReasonLabel.style.marginBottom = '5px';

      const dropdown = document.createElement('select');
      dropdown.id = 'requotereason'
      dropdown.style.width = '100%';
      dropdown.style.padding = '5px';
      dropdown.style.marginBottom = '10px';
      dropdown.style.border = '1px solid #ccc';
      dropdown.style.borderRadius = '4px';

      requoteReasons.forEach(reason => {
        const option = document.createElement('option');
        option.value = reason.code;
        option.textContent = reason.label;
        dropdown.appendChild(option);
      });

      const incomingRfpDateLabel = document.createElement('label');
      incomingRfpDateLabel.textContent = 'Incoming RFP date';
      incomingRfpDateLabel.style.display = 'block';
      incomingRfpDateLabel.style.marginTop = '5px';
      incomingRfpDateLabel.style.marginBottom = '5px';

      let today = new Date(quotedatereceived);

      if (isNaN(today.getTime()) || !quotedatereceived) {
        today = new Date();
      }
      const year = today.getFullYear();
      const month = String(today.getMonth() + 1).padStart(2, '0');
      const day = String(today.getDate()).padStart(2, '0');

      const dateInput = document.createElement('input');
      dateInput.type = 'date';
      dateInput.value = `${year}-${month}-${day}`;
      dateInput.style.width = '95%';
      dateInput.style.padding = '5px';
      dateInput.style.marginBottom = '10px';
      dateInput.style.border = '1px solid #ccc';
      dateInput.style.borderRadius = '4px';

      const maxNumberLabel = document.createElement('label');
      maxNumberLabel.textContent = 'Current Requote Number : ' + requoteNumber?.toString();
      maxNumberLabel.style.display = 'block';
      maxNumberLabel.style.marginTop = '5px';
      maxNumberLabel.style.fontWeight = 'bold';

      const numberLabel = document.createElement('label');
      numberLabel.textContent = 'Requote Number';
      numberLabel.style.display = 'block';
      numberLabel.style.marginTop = '10px';
      numberLabel.style.marginBottom = '5px';

      const numberInput = document.createElement('input');
      numberInput.type = 'number';
      numberInput.value = (requoteNumber + 1)?.toString(); // Convert the number to a string
      numberInput.style.width = '100%';
      numberInput.style.padding = '5px';
      numberInput.style.marginBottom = '10px';
      numberInput.style.border = '1px solid #ccc';
      numberInput.style.borderRadius = '4px';

      const submitBtn = document.createElement('button');
      submitBtn.textContent = 'Submit';
      submitBtn.style.padding = '5px 15px';
      submitBtn.style.border = 'none';
      submitBtn.style.borderRadius = '4px';
      submitBtn.style.backgroundColor = '#007bff';
      submitBtn.style.color = '#fff';
      submitBtn.style.cursor = 'pointer';

      const cancelBtn = document.createElement('button');
      cancelBtn.textContent = 'Cancel';
      cancelBtn.style.padding = '5px 15px';
      cancelBtn.style.marginLeft = '10px';
      cancelBtn.style.border = 'none';
      cancelBtn.style.borderRadius = '4px';
      cancelBtn.style.backgroundColor = '#6c757d';
      cancelBtn.style.color = '#fff';
      cancelBtn.style.cursor = 'pointer';

      const errorMessage = document.createElement('div');
      errorMessage.style.color = 'red';
      errorMessage.style.marginTop = '10px';
      errorMessage.style.visibility = 'hidden'; // Initially hidden

      submitBtn.onclick = function () {
        const selectedReason = dropdown.value;
        const requoteNumber = parseInt(numberInput.value, 10); // Convert the string value back to a number
        const incomingRfpDate = new Date(dateInput.value ?? null);

        if (selectedReason && !isNaN(requoteNumber) && requoteNumber > 0 && incomingRfpDate instanceof Date && !isNaN(incomingRfpDate.getTime())) {
          resolve({ reason: selectedReason, requoteNumber, incomingRfpDate });
          document.body.removeChild(overlay);
          document.body.removeChild(dialog);
        } else {
          errorMessage.textContent = "Please select a Requote reason, Incoming RFP date and enter a valid Requote number.";
          errorMessage.style.visibility = 'visible'; // Show error message
        }
      };

      cancelBtn.onclick = function () {
        resolve({ reason: null, requoteNumber: null, incomingRfpDate: null });
        document.body.removeChild(overlay);
        document.body.removeChild(dialog);
      };

      dialog.appendChild(title);
      dialog.appendChild(statusReasonLabel);
      dialog.appendChild(dropdown);
      dialog.appendChild(incomingRfpDateLabel);
      dialog.appendChild(dateInput);
      dialog.appendChild(maxNumberLabel);
      dialog.appendChild(numberLabel);
      dialog.appendChild(numberInput);
      dialog.appendChild(submitBtn);
      dialog.appendChild(cancelBtn);
      dialog.appendChild(errorMessage);

      document.body.appendChild(overlay);
      document.body.appendChild(dialog);
    });
  }

  updateRequoteName(existingName: string, requoteNumber: number): string {

    const regex = /R\d+/;

    if (regex.test(existingName)) {
      return existingName.replace(regex, `R${requoteNumber}`);
    }

    const dashPattern = /(-\s+R\d+|R\d+)$/;

    if (!dashPattern.test(existingName)) {
      if (!existingName.endsWith(' ') && !existingName.endsWith('-')) {
        existingName += ' -';
      }
    }

    return `${existingName} R${requoteNumber}`;
  }
}


export async function onLoad(executionContext) {

  const formContext = executionContext.getFormContext();
  let division, statecode;

  const opportunity = formContext.getAttribute(QUOTEFIELDS.Opportunity).getValue();

  if (opportunity) {
    const oppId = opportunity[0].id.replace(/[{}}]/g, '')
    await Xrm.WebApi.retrieveRecord(ENTITY.opportunity, oppId, "?$select=er_branchcode&$expand=er_stateid($select=er_statecode)").then(
      function success(result) {
        console.log(result);
        division = result.er_branchcode;
        statecode = result.er_stateid?.er_statecode;
      },
      function error(er) {
        console.log(er.message);
      }
    )
  }
  filterCarrierLookup(executionContext, division, statecode, QUOTEFIELDS.Carrier)
}

function filterCarrierLookup(executionContext, division, statecode, fieldName) {
  const formContext = executionContext.getFormContext();
  const toLookupControl = formContext.getControl(fieldName);
  toLookupControl.addPreSearch(function () {
    const fetchXML = ` <filter>
                <condition attribute="er_divisioncode" operator="like" value="%${division}%" />
                <condition attribute="er_contractsbystate" operator="like" value="%${statecode}%" />
                <filter type="or">
                  <condition attribute="er_accounttypechoice" operator="eq" value="7" />
                  <condition attribute="er_accounttypechoice" operator="eq" value="8" />
                </filter>
              </filter>`
    toLookupControl.addCustomFilter(fetchXML, ENTITY.account);
  });
}
// Exporting an instance of the class
const opportunityQuotesConfig = new OpportunityQuotesConfig();

export { opportunityQuotesConfig };
