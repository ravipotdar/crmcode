var accountHierarchy = {
    getHierarchyConfig() {
        return {
            entityConfig: {
                account: {
                    defaultExpanded: x => x.record.depth <= 1,
                    relationships: [{
                        field: 'account.parentaccountid',
                        displayMode: 'inline',
                        showWhenEmpty: false,
                    }, {
                        field: 'contact.parentcustomerid',
                    }, {
                        field: 'opportunity.customerid',
						collectionLabel: 'Open Opportunities',
                    }, {
                        field: 'incident.customerid',
						collectionLabel: 'Open Cases',
                    }],
                    tile: {
                        fields: ['primarycontactid',],
                    },
                },
                contact: {
                    tile: {
                        fields: ['emailaddress1', 'telephone1'],
                        subheader: 'jobtitle',
                    },
                    relationships: [{
                        field: 'opportunity.customerid',
						collectionLabel: 'Open Opportunities',
                    }, {
                        field: 'incident.customerid',
						collectionLabel: 'Open Cases',
                    }],
                },

                opportunity: {
                    tile: {
                        fields: ['name', 'estimatedclosedate'],
                    },
                    filter: `<condition attribute='statecode' operator='eq' value='0' />`,
                },
                appointment: {
                    tile: {
                        fields: ['regardingobjectid','scheduledend'],
                    },
                    filter: `<condition attribute='statecode' operator='eq' value='0' />`,
                },

              
                incident: {
                    tile: {
                        image: null,
                        fields: ['title', 'subjectid'],
                    },
                    filter: `<condition attribute='statecode' operator='eq' value='0' />`,
                },
            },
        };
    }
};
