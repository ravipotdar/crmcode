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
