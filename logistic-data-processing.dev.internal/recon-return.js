import http from "k6/http";
import { group, check, sleep } from "k6";

const BASE_URL = "http://logistic-data-processing.dev.internal";
// Sleep duration between successive requests.
// You might want to edit the value of this variable or remove calls to the sleep function on the script.
const SLEEP_DURATION = 0.1;
// Global variables should be initialized.
let updatedBy = "ferischa@evermos.com";
let xUserid = "ferischa@evermos.com";

export default function() {   
group("/v1/recon-return", () => {
    let isOriginNotMatch = 'TODO_EDIT_THE_ISORIGINNOTMATCH'; // specify value as there is no example value for this parameter in OpenAPI spec
    let isFlatRate = 'TODO_EDIT_THE_ISFLATRATE'; // specify value as there is no example value for this parameter in OpenAPI spec
    let pageNumber = 'TODO_EDIT_THE_PAGENUMBER'; // specify value as there is no example value for this parameter in OpenAPI spec
    let endDate = 'TODO_EDIT_THE_ENDDATE'; // specify value as there is no example value for this parameter in OpenAPI spec
    let isDestinationNotMatch = 'TODO_EDIT_THE_ISDESTINATIONNOTMATCH'; // specify value as there is no example value for this parameter in OpenAPI spec
    let sbu = 'TODO_EDIT_THE_SBU'; // specify value as there is no example value for this parameter in OpenAPI spec
    let orderStatus = 'TODO_EDIT_THE_ORDERSTATUS'; // specify value as there is no example value for this parameter in OpenAPI spec
    let pageSize = 'TODO_EDIT_THE_PAGESIZE'; // specify value as there is no example value for this parameter in OpenAPI spec
    let remark = 'TODO_EDIT_THE_REMARK'; // specify value as there is no example value for this parameter in OpenAPI spec
    let returnStartDate = 'TODO_EDIT_THE_RETURNSTARTDATE'; // specify value as there is no example value for this parameter in OpenAPI spec
    let awbNumber = 'TODO_EDIT_THE_AWBNUMBER'; // specify value as there is no example value for this parameter in OpenAPI spec
    let paymentEndDate = 'TODO_EDIT_THE_PAYMENTENDDATE'; // specify value as there is no example value for this parameter in OpenAPI spec
    let isCOD = 'TODO_EDIT_THE_ISCOD'; // specify value as there is no example value for this parameter in OpenAPI spec
    let filename = 'TODO_EDIT_THE_FILENAME'; // specify value as there is no example value for this parameter in OpenAPI spec
    let returnEndDate = 'TODO_EDIT_THE_RETURNENDDATE'; // specify value as there is no example value for this parameter in OpenAPI spec
    let logisticId = 'TODO_EDIT_THE_LOGISTICID'; // specify value as there is no example value for this parameter in OpenAPI spec
    let isAmountNotMatch = 'TODO_EDIT_THE_ISAMOUNTNOTMATCH'; // specify value as there is no example value for this parameter in OpenAPI spec
    let startDate = 'TODO_EDIT_THE_STARTDATE'; // specify value as there is no example value for this parameter in OpenAPI spec
    let paymentStartDate = 'TODO_EDIT_THE_PAYMENTSTARTDATE'; // specify value as there is no example value for this parameter in OpenAPI spec

    // Request No. 1: Filter recon return with startDate, endDate and isAmountNotMatch is true
    {
        let url = BASE_URL + `/v1/recon-return?startDate=${'2024-01-01'}&endDate=${'2024-01-05'}&logisticId=${1}&isAmountNotMatch=${'true'}`;
        let request = http.get(url);

        check(request, {
            "OK": (r) => r.status === 200
        });
    };
    // Request No. 2: Filter recon return with startDate, endDate and isAmountNotMatch is false
    {
        let url = BASE_URL + `/v1/recon-return?startDate=${'2024-01-01'}&endDate=${'2024-01-05'}&logisticId=${1}&isAmountNotMatch=${'false'}`;
        let request = http.get(url);
    
        check(request, {
            "OK": (r) => r.status === 200
        });
    };
    // Request No. 3: Filter recon return with returnStartDate, returnEndDate and isDestinationNotMatch is true
    {
        let url = BASE_URL + `/v1/recon-return?startDate=${'2024-01-01'}&endDate=${'2024-01-05'}&logisticId=${1}&isAmountNotMatch=${'true'}`;
        let request = http.get(url);
    
        check(request, {
            "OK": (r) => r.status === 200
        });
    };  
    // Request No. 4: Filter recon return with returnStartDate, returnEndDate and isDestinationNotMatch is false
    {
        let url = BASE_URL + `/v1/recon-return?startDate=${'2024-01-01'}&endDate=${'2024-01-05'}&logisticId=${1}&isAmountNotMatch=${'false'}`;
        let request = http.get(url);
    
        check(request, {
            "OK": (r) => r.status === 200
        });
    };  
    // Request No. 5: Filter recon return with returnStartDate, returnEndDate and isDestinationNotMatch is true
    {
        let url = BASE_URL + `/v1/recon-return?startDate=${'2024-01-01'}&endDate=${'2024-01-05'}&logisticId=${1}&isAmountNotMatch=${'true'}`;
        let request = http.get(url);
    
        check(request, {
            "OK": (r) => r.status === 200
        });
    };  
    // Request No. 6: Filter recon return with returnStartDate, returnEndDate and isDestinationNotMatch is false
    {
        let url = BASE_URL + `/v1/recon-return?returnStartDate=${'2024-01-01'}&returnEndDate=${'2024-06-06'}&isAmountNotMatch=${'false'}`;
        let request = http.get(url);
    
        check(request, {
            "OK": (r) => r.status === 200
        });
    };  
    // Request No. 7: Filter recon return with startDate, endDate and filename
    {
        let url = BASE_URL + `/v1/recon-return?startDate=${'2024-01-01'}&endDate=${'2024-06-06'}&filename=${'template_recon_return_revision_2024-06-04 (1).csv'}`;
        let request = http.get(url);
    
        check(request, {
            "OK": (r) => r.status === 200
        });
    }                 
})
};