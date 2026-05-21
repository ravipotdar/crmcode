var er_gridCarrierAppointments = {
    loadGridConfig : function (e) {
    debugger;
    var form = e.getFormContext();
    //var type = form.getAttribute('new_recordtype').getValue();
    var contactid = form.data.entity.getId();
    var regedid = "00000000-0000-0000-0000-000000000000";
    if(form.getAttribute('er_regedprofileid').getValue() != null){
        regedid = form.getAttribute('er_regedprofileid').getValue()[0].id;
    }
    return {
    view : '{399827A6-A132-45F3-B381-00632320F3FC}',
    allowCreate: false,
    allowDelete: false,
    allowUpdate: false,

    additionalFilterXml:  "    <filter type='and'>" +
    "      <condition attribute='statecode' operator='eq' value='0'/>" +
    "       <filter type='or'>" +
    "           <condition attribute='er_contactid' operator='eq' value='"+contactid+"'/>" +
    "           <condition attribute='er_regedprofileid' operator='eq' value='"+regedid+"'/>"+
    "       </filter>"+
    "      </filter>"
    };
    }
   };

   var er_gridLicenseEffGrid = {
    loadGridConfig : function (e) {
    debugger;
    var form = e.getFormContext();
    var contactid = form.data.entity.getId();
    var regedid = "00000000-0000-0000-0000-000000000000";
    if(form.getAttribute('er_regedprofileid').getValue() != null){
        regedid = form.getAttribute('er_regedprofileid').getValue()[0].id;
    }

    //var regedid = form.getAttribute('er_regedprofileid').getValue();
    return {
    view : '{9c6b2e98-d5c1-4e7f-9a9e-92ae08106737}',
    allowCreate: false,
    allowDelete: false,
    allowUpdate: false,

    additionalFilterXml:  "    <filter type='and'>" +
    "      <condition attribute='statecode' operator='eq' value='0'/>" +
    "       <filter type='or'>" +
    "           <condition attribute='hsl_contactid' operator='eq' value='"+contactid+"'/>" +
    "           <condition attribute='er_regedprofileid' operator='eq' value='"+regedid+"'/>"+
    "       </filter>"+
    "      </filter>"
    };
    }
   };

var er_gridCometAgents = {
    loadGridConfig : function (e) {
    debugger;
    var form = e.getFormContext();
    //var type = form.getAttribute('new_recordtype').getValue();
    var accountid = form.data.entity.getId();
    var mcode = "0000";
    if(form.getAttribute('er_mcode').getValue() != null){
        mcode = form.getAttribute('er_mcode').getValue();
    }
    return {
    view : '{558a61ed-ef34-f011-8c4e-000d3a310c66}',
    allowCreate: false,
    allowDelete: false,
    allowUpdate: false,
   columnSettings: {
		er_name: {
		width: '100px',
		allowEdit: false
			},
		statecode: {
		width: '75px',
		allowEdit: false
			},
		er_cometid: {
		width: '75px',
		allowEdit: false
			},
		er_description: {
		width: '300px',
		allowEdit: false
			},
		er_branchchoice: {
		width: '100px',
		allowEdit: false
			},
		er_revenuebucket: {
		width: '150px',
		allowEdit: false
			},
		er_special: {
		width: '100px',
		allowEdit: false
			},
		},

    additionalFilterXml:  "    <filter type='and'>" +
    "           <condition attribute='er_mcode' operator='eq' value='"+mcode+"'/>" +
    "      </filter>"
    };
    }
   };