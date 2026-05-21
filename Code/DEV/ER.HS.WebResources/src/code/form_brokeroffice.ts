import EventContext = Xrm.Events.EventContext;

const ENTITY = {
    er_office: 'er_office',
    account: 'account',
    er_agencyoffice: 'er_agencyoffice',
    contact: "contact"
}

const BROKEROFFICE_FIELD = {
    er_officeid: 'er_officeid',
    er_brokerid: 'er_brokerid'
}

const OFFICE_FIELD = {
    er_officeid: 'er_officeid',
}
const CONFIG = {
    EmptyGuid: '00000000-0000-0000-0000-000000000000'
}

export async function onLoad(executionContext: EventContext) {
    const brokerOffice = new BrokerOfficeHandler(executionContext);
    brokerOffice.filterOfficeLookup();
}


class BrokerOfficeHandler {
    private formContext: Xrm.FormContext;
    private searchFilterCondition: string;
    private officeIds: string[];
    constructor(executionContext: Xrm.Events.EventContext) {
        this.formContext = executionContext.getFormContext();
        this.initialize();
    }

    private initialize() {
        const brokerControl = this.formContext.getAttribute(BROKEROFFICE_FIELD.er_brokerid);
        if (brokerControl) {
            brokerControl.addOnChange(() => this.filterOfficeLookup(true));
        }
    }

    //#220828: JS to filter Office selection on Broker Office.
    public async filterOfficeLookup(isLookupChanged: boolean = false) {
        const broker = this.formContext.getAttribute(BROKEROFFICE_FIELD.er_brokerid)?.getValue();
        if (broker) {
            if (isLookupChanged)
                this.formContext.getAttribute(BROKEROFFICE_FIELD.er_officeid).setValue(null);
            await this.getOfficesRelatedToAgency();
            this.setOfficeLookup();
            return;
        }
    }
    private async getOfficesRelatedToAgency() {
        this.officeIds = [];
        const offices: string[]=[];
        const contact = this.formContext.getAttribute(BROKEROFFICE_FIELD.er_brokerid)?.getValue();
        if (contact) {
            let accountId: string | null = null;
            const contactId = contact[0].id.replace(/[{}}]/g, '');
            await Xrm.WebApi.retrieveRecord(ENTITY.contact, contactId, "?$select=_parentcustomerid_value").then(
                function success(result) {
                    if (result._parentcustomerid_value) {
                        accountId = result._parentcustomerid_value.replace(/[{}}]/g, '');
                    }
                },
                function (error) {
                    console.log(error.message);
                }
            );
            if (accountId) {
                //Get primary office if it is active 
                await Xrm.WebApi.retrieveRecord(ENTITY.account, accountId, "?$select=_er_officeid_value&$expand=er_OfficeId($select=er_officeid)&$filter=(er_OfficeId/statecode eq 0)").then(
                    function success(result) {
                        if (result._er_officeid_value) {
                            offices.push(result._er_officeid_value.replace(/[{}}]/g, ''))
                        }
                    },
                    function (error) {
                        console.log(error.message);
                    }
                );
                //Get Related Agency offices for selected Agency
                await Xrm.WebApi.retrieveMultipleRecords(ENTITY.er_agencyoffice, `?$select=_er_officeid_value&$filter=(_er_agencyid_value eq ${accountId}  and statecode eq 0)`).then(
                    function success(result) {
                        for (let i = 0; i < result.entities.length; i++) {
                            if (result.entities[i]._er_officeid_value) {
                                offices.push(`${result.entities[i]._er_officeid_value.replace(/[{}}]/g, '')}`);
                            }
                        }
                    },
                    function (error) {
                        console.log(error.message);
                    }
                );
            }
        }
         this.officeIds.push(...offices);
        if (this.officeIds.length == 0) {
            this.officeIds.push(CONFIG.EmptyGuid);
        }
    }

    private setOfficeLookup() {

        const officeControl = this.formContext.getControl<Xrm.Controls.LookupControl>(BROKEROFFICE_FIELD.er_officeid);
        officeControl.removePreSearch(this.preSearchHandler);

        let inClause = '';
        this.officeIds.forEach(function (currentValue) {
            inClause += `<value>${currentValue}</value>`;
        });
        this.searchFilterCondition = `<filter> <condition attribute='${OFFICE_FIELD.er_officeid}' operator="in" >${inClause}</condition></filter>`
        officeControl.addPreSearch(this.preSearchHandler);
    }

    private preSearchHandler = () => {
        const officeControl = this.formContext.getControl<Xrm.Controls.LookupControl>(BROKEROFFICE_FIELD.er_officeid);
        officeControl.addCustomFilter(this.searchFilterCondition, ENTITY.er_office);
    };
}
