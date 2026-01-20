import http from "k6/http";
import { group, check, sleep } from "k6";

const BASE_URL = "http://evm-3pl-client-gateway.dev.internal";
// Sleep duration between successive requests.
// You might want to edit the value of this variable or remove calls to the sleep function on the script.
const SLEEP_DURATION = 0.1;
// Global variables should be initialized.
//let Authorization="Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjbGllbnRJZCI6ImEzNzk3OGFkLWFhMjItNGM5Yi1hMmFlLWU3ZTk1NTQ2NTZmMiIsImV4cGlyZXNJbiI6MTcwMjM4MDM3OX0.NzUysgAPhSL4o42rL3u5SR4cKscx8eEiREfi1PND0Dk"

export default function(){   

    group("/v1/authentication", () => {

        // Request No. 1: 
        {
            let url = BASE_URL + `/v1/authentication`;
            // TODO: edit the parameters of the request body.
            let body = {"clientKey": "bqa", "clientSecret": "bqa123"};
            let params = {headers: {"Content-Type": "application/json", "Accept": "application/json"}};
            let request = http.post(url, JSON.stringify(body), params);
            console.log(request.body)

            check(request, {
                "OK": (r) => r.status === 200
            });
        }
    });}