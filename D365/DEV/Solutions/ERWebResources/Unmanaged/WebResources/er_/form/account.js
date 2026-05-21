function validateTINformat(executionContext) {
    var formContext = executionContext.getFormContext();
    var tinnumber = formContext.getAttribute("er_tinnumber").getValue();
    var tinTypeCode = formContext.getAttribute("er_tintypecode").getValue();

    if (tinTypeCode === null) {
        formContext.getControl("er_tinnumber").clearNotification();
        return;
    }
    else{
        if(tinnumber === null){
            formContext.getControl("er_tinnumber").clearNotification();
        return;
        }
        else{
            const ssntin_regex = /^\d{3}-\d{2}-\d{4}$/;
            const eintin_regex = /^\d{2}-\d{7}$/;

             if (tinTypeCode === 122210000) {
              // Pattern for 122210000: xxx-xx-xxxx
        
             if(tinnumber.match(ssntin_regex) != null){
                formContext.getControl("er_tinnumber").clearNotification();
            }
                else {
                    formContext.getControl("er_tinnumber").setNotification("Invalid TIN Format - Set as xxx-xx-xxxx");
                }
            } else if (tinTypeCode === 122210001) {
                // Pattern for 122210001: xx-xxxxxxx
                if(tinnumber.match(eintin_regex) != null){
                    formContext.getControl("er_tinnumber").clearNotification();
                }
                else {
                    formContext.getControl("er_tinnumber").setNotification("Invalid TIN Format - Set as xx-xxxxxxx");
                }
            }

    
            }
         }
}
      

// You can call this function on the onChange event of the er_TaxIdentificationNumber and er_tintypecode fields


function validateSIC(executionContext) {
    var formContext = executionContext.getFormContext();
    var sicnumber = formContext.getAttribute("sic").getValue();
    
    if (sicnumber === null) {
        formContext.getControl("sic").clearNotification();
        return;
    }

        else{
            const sic_regex = /^\d{4}$/;         
       
             if((sicnumber.match(sic_regex) != null) && ((sicnumber >= 100 && sicnumber <= 9999) || (sicnumber == 0000)) ){
                formContext.getControl("sic").clearNotification();
            }
                else {
                    formContext.getControl("sic").setNotification("Invalid SIC number");
                }
    
            }
       
}

 
// Function to retrieve records and then set a lookup
function Setadd1StateLookup(executionContext) {

	var formContext = executionContext.getFormContext();
	var varState = formContext.getAttribute("address1_stateorprovince").getValue();
    var entityName = "hsl_state"; // Logical name of the entity
    var query = "?$select=hsl_stateid,hsl_name,er_statecode&$filter=hsl_abbreviation eq '"+varState+"'"; // OData query to find a specific record
	    
    Xrm.WebApi.retrieveMultipleRecords(entityName,query).then(
        function success(result) {
            // Check if any records were returned
            if (result.entities.length > 0) {
                var targetRecord = result.entities[0]; // Get the first record found
				var lookupValue = new Array();
				lookupValue[0] = new Object();
				lookupValue[0].id = targetRecord.hsl_stateid;
				lookupValue[0].name = targetRecord.hsl_name;
				lookupValue[0].entityType = "hsl_state";
				
				formContext.getAttribute("hsl_stateid").setValue(lookupValue);

               
            } else {
                formContext.getAttribute("hsl_stateid").setValue(null);
            }
        },
        function (error) {
            console.log(error.message);
            // Handle error conditions
        }
    );
}

function Setadd2StateLookup(executionContext) {

	var formContext = executionContext.getFormContext();
	var varState = formContext.getAttribute("address2_stateorprovince").getValue();
    var entityName = "hsl_state"; // Logical name of the entity
    var query = "?$select=hsl_stateid,hsl_name,er_statecode&$filter=hsl_abbreviation eq '"+varState+"'"; // OData query to find a specific record
	    
    Xrm.WebApi.retrieveMultipleRecords(entityName,query).then(
        function success(result) {
            // Check if any records were returned
            if (result.entities.length > 0) {
                var targetRecord = result.entities[0]; // Get the first record found
				var lookupValue = new Array();
				lookupValue[0] = new Object();
				lookupValue[0].id = targetRecord.hsl_stateid;
				lookupValue[0].name = targetRecord.hsl_name;
				lookupValue[0].entityType = "hsl_state";
				
				formContext.getAttribute("er_address2_stateid").setValue(lookupValue);

               
            } else {
                formContext.getAttribute("er_address2_stateid").setValue(null);
            }
        },
        function (error) {
            console.log(error.message);
            // Handle error conditions
        }
    );
}