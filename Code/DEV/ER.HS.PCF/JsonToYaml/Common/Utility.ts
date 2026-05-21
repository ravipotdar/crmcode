
export class Utility{

        performJsonCleanup(jsonObj:any, labelData:any):any {
            const replaceLabelofJsonObj = JSON.parse(JSON.stringify(jsonObj).replace("MBA_DATA", labelData.MBA_LABEL)
                .replace("RF_DATA", labelData.RF_LABEL)
                .replace("FLEX_DATA", labelData.FLEX_LABEL)
                .replace("MBT_DATA", labelData.MBT_LABEL)
                .replace("SFDC_DATA", labelData.SFDC_LABEL)
                .replace("ERC_DATA", labelData.ERC_LABEL)
                .replace("MBAAB_DATA", labelData.MBAAB_LABEL)
                .replace("MAY_DATA", labelData.MAY_LABEL));
       
            const cleanupJson1 = this.removeEmptyProperty(replaceLabelofJsonObj);
            //Remove the node/object which does not have any property after cleanup
            const cleanupJson2 = this.removeEmptyProperty(cleanupJson1);
            //Remove the node/object/array which does not have any property after cleanup
            const cleanupJson3 = this.removeEmptyProperty(cleanupJson2);
            //console.log(cleanupJson3);
            return cleanupJson3;
        }

        removeEmptyProperty(object:any) {
            for (const property in object) {
                if (Object.prototype.hasOwnProperty.call(object, property)) {
                    if (Array.isArray(object)) {
                        this.removeEmptyValueFromArray(object);
                    }
                    else if (typeof object[property] === "object") {
                      
                        if ((object[property] === null || object[property] === "" || JSON.stringify(object[property]) == "{}" || JSON.stringify(object[property]) == "[]")) {
                            delete object[property];
                        }
                        else {
                            this.removeEmptyProperty(object[property]);
                        }
                    }
                    else {
                      
                        if ((object[property] === null || object[property] === "")) {
                            delete object[property];
                        }
                    }
                }
            }
            return object;
        }

        removeEmptyValueFromArray = function (obj:any) {
            for (let i = 0; i < obj.length; i++) {
                if (obj[i] === null || obj[i] === "" || obj[i] === undefined) {
                    obj.splice(i, 1);
                    i--;
                }
            }
            return obj;
        }
}

//Sample Data
export const sampleJsonData:object={
            "MBA_DATA": {
                "ID": null,
                "PrimaryContact": {
                    "Id": "9C63A095-25DB-E111-BB87-005056B40109",
                    "Name": "Jean Cadman"
                },
                "JeopardyCause": "",
                "LostBusinessEffectiveDate": "",
                "GroupCancelReason": "",
                "BenefitWaitingPeriod": "",
                "COBRAContinuationType": "",
                "CRMWinDate": "",
                "CRMEffDtExpectedRevenue": "",
                "CRMEstExpectedRevenue": "",
                "CometAcctDept": "",
                "CreatedOn": "2012-07-31T15:37:15"
            },
            "RF_DATA": {
                "ID": null,
                "RF_CarriersQuoted": "Q001"
            }
            ,
            "FLEX_DATA": {
                "ID": null,
                "AccountRatingCode": {
                    "Code": 0,
                    "Name": "",
                    "textOptions": ['AA', null, 'BB', '', undefined]
                },
                "CustomerTypeCode": {
                    "Code": "",
                    "Name": "",
                    "textOptions": [null, '', undefined]
                },
                "flex_externalagencyid": "d",
                "flex_externalid": "",
                "flex_salesforceaccountid": ""
            }
            ,
            "MBT_DATA": {
                "ID": "4",
                "CarriersQuoted": "",
                "textOptions":['AA',null,'BB','',undefined]
            }
            ,
            "SFDC_DATA": {
                "ID": "5",
                "CarriersQuoted": "SFDC1"
            }
            ,
            "ERC_DATA": {
                "ID": "ERC5",
                "CarriersQuoted": "ERC1"
            }
            ,
            "MBAAB_DATA": {
                "ID": "MBAAB-1",
                "CarriersQuoted": ""
            }
            ,
            "MAY_DATA": {
                "ID": "MAY5",
                "CarriersQuoted": "MAY1"
            }
};
export const sampleLabelData:object = {
            "MBA_LABEL": "MBA header",
            "RF_LABEL":  "RF header",
            "FLEX_LABEL": "FLEX header",
            "MBT_LABEL": "MBT header",
            "SFDC_LABEL": "SFDC header",
            "ERC_LABEL": "ERC header",
            "MBAAB_LABEL": "MBAAB header",
            "MAY_LABEL": "MAY header",
};
    
    
