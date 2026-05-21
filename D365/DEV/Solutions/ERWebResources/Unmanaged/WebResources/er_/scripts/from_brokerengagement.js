function validatetelephone(executionContext) {
    var formContext = executionContext.getFormContext();
    var telephone = formContext.getAttribute("er_telephone1").getValue();
	var cleaned = ('' + telephone).replace(/\D/g, '');
    var match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
	formContext.getControl("er_telephone1").clearNotification();

	
	
        if(telephone === null){
            formContext.getControl("er_telephone1").clearNotification();
        return;
        }
        else{
				if (match) {
				var formatedPhone = '(' + match[1] + ') ' + match[2] + '-' + match[3];
				formContext.getAttribute("er_telephone1").setValue(formatedPhone);			
				}
			else {
			formContext.getControl("er_telephone1").setNotification("Invalid Phone Number. Please Enter 10 Digits xxx-xx-xxxx");
			}
		}
	}