function validateSIC(executionContext) {
    var formContext = executionContext.getFormContext();
    var sicnumber = formContext.getAttribute("er_siccode").getValue();
    
    if (sicnumber === null)  {
        formContext.getControl("er_siccode").clearNotification();
        return;
    }

        else{
            const sic_regex = /^\d{4}$/;         
       
             if((sicnumber.match(sic_regex) != null) && ((sicnumber >= 100 && sicnumber <= 9999) || (sicnumber == 0000)) ){
                formContext.getControl("er_siccode").clearNotification();
            }
                else {
                    formContext.getControl("er_siccode").setNotification("Invalid SIC number");
                }
    
            }
       
}