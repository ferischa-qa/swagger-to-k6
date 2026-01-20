import http from "k6/http";
import { group, check, sleep } from "k6";

const BASE_URL = "http://evm-3pl-client-gateway.dev.internal";
// Sleep duration between successive requests.
// You might want to edit the value of this variable or remove calls to the sleep function on the script.
const SLEEP_DURATION = 0.1;
// Global variables should be initialized.
let Authorization="Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjbGllbnRJZCI6ImEzNzk3OGFkLWFhMjItNGM5Yi1hMmFlLWU3ZTk1NTQ2NTZmMiIsImV4cGlyZXNJbiI6MTcwNDg4NzE4MH0.up1Qbd8U0SL23BEP8TsLQbWqxEXbB3bQNh35vouUsFY"

export default function(){    group("/v1/rates", () => {

    // Request No. 1: Get Rate Evershipper Feroro Bandung
    {
        let url = BASE_URL + `/v1/rates`;
        // TODO: edit the parameters of the request body.
        let body = {"customRateKey":"","destinationLatitude":0,"destinationLongitude":0,"destinationPostalCode":"40524","destinationSubDistrictName":"Setiamanah","height":5,"isCod":false,"isUseInsurance":false,"itemPrice":615000,"length":29,"logisticCode":["EVS"],"originLatitude":0,"originLongitude":0,"originPostalCode":"40242","originSubDistrictName":"Nyengseret","packageTypeId":1,"serviceCode":["FRR-Feroro Bandung"],"serviceType":null,"shipmentType":2,"weight":2000,"width":22};
        let params = {headers: {"Content-Type": "application/json", "Accept": "application/json","Authorization":`${Authorization}`}};
        let request = http.post(url, JSON.stringify(body), params);
        console.log(request.body);

        check(request, {
            "OK": (r) => r.status === 200,
            "Rate Price": (r) => r.json().data.reguler[0].price === 10000
        });
    };
    // Request No. 2: Get Rate Evershipper Feroro Jakarta
    {
        let url = BASE_URL + `/v1/rates`;
        // TODO: edit the parameters of the request body.
        let body = {"customRateKey":"","destinationLatitude":0,"destinationLongitude":0,"destinationPostalCode":"13510","destinationSubDistrictName":"Kramat Jati","height":5,"isCod":false,"isUseInsurance":false,"itemPrice":615000,"length":29,"logisticCode":["EVS"],"originLatitude":0,"originLongitude":0,"originPostalCode":"13510","originSubDistrictName":"Kramat Jati","packageTypeId":1,"serviceCode":["FRO-Feroro Jakarta"],"serviceType":null,"shipmentType":2,"weight":2000,"width":22};
        let params = {headers: {"Content-Type": "application/json", "Accept": "application/json","Authorization":`${Authorization}`}};
        let request = http.post(url, JSON.stringify(body), params);
        console.log(request.body);

        check(request, {
            "OK": (r) => r.status === 200,
            "Rate Price": (r) => r.json().data.reguler[0].price === 0
        });
    };
        // Request No. 3: Get Rates Not Covered by Evershipper Feroro Bandung
    {
            let url = BASE_URL + `/v1/rates`;
            // TODO: edit the parameters of the request body.
            let body = {"customRateKey":"","destinationLatitude":0,"destinationLongitude":0,"destinationPostalCode":"13510","destinationSubDistrictName":"Kramat Jati","height":5,"isCod":false,"isUseInsurance":false,"itemPrice":615000,"length":29,"logisticCode":["EVS"],"originLatitude":0,"originLongitude":0,"originPostalCode":"40242","originSubDistrictName":"Nyengseret","packageTypeId":1,"serviceCode":["FRR-Feroro Bandung"],"serviceType":null,"shipmentType":2,"weight":2000,"width":22};
            let params = {headers: {"Content-Type": "application/json", "Accept": "application/json","Authorization":`${Authorization}`}};
            let request = http.post(url, JSON.stringify(body), params);
         console.log(request.body);
    
        check(request, {
              "OK": (r) => r.status === 200
         });
    };
     // Request No. 4: Get Rates Not Covered by Evershipper Feroro Jakarta
    {
        let url = BASE_URL + `/v1/rates`;
        // TODO: edit the parameters of the request body.
        let body = {"customRateKey":"","destinationLatitude":0,"destinationLongitude":0,"destinationPostalCode":"40524","destinationSubDistrictName":"Setiamanah","height":5,"isCod":false,"isUseInsurance":false,"itemPrice":615000,"length":29,"logisticCode":["EVS"],"originLatitude":0,"originLongitude":0,"originPostalCode":"13510","packageTypeId":1,"serviceCode":["FRO-Feroro Jakarta"],"serviceType":null,"shipmentType":2,"weight":2000,"width":22};
        let params = {headers: {"Content-Type": "application/json", "Accept": "application/json","Authorization":`${Authorization}`}};
        let request = http.post(url, JSON.stringify(body), params);
        console.log(request.body);

        check(request, {
            "OK": (r) => r.status === 200
        });
    };
});}