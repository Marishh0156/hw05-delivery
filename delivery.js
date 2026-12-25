/*მიტანის სერვისის კალკულატორი
პროგრამა დაითვლის შეკვეთის ღირებულებას, მიტანის ღირებულებასა და საბოლოო ჯამს.

საფასურის წესები:
1. კლუბის წევრისთვის მიტანა უფასოა;
2. 150 ₾ ან მეტი ღირებულების პროდუქციაზე მიტანა უფასოა;
3. თბილისში მიტანა 7₾;
4. რეგიონებში 12₾;
*/

// მონაცემები
const isMember = false;
const price = 55;
const quantity = 2;
const city = ("Batumi");

//გამოთვლა
const subtotal = price * quantity;

// გადაწყვეტილება
let fee;
if (isMember || subtotal >= 150) {
    fee = 0;
} else if ( subtotal<150&&city=="Tbilisi"){
    fee =7;
}else {
    fee = 12;
}

const total = subtotal + fee;

// შედეგი

console.log(`შეკვეთა:${subtotal}, მიტანა:${fee}, სულ:${total}`);

/* მონაცემების შეცვლა
const isMember = true;
const price = 20;
const quantity = 8;
const city = ("Tbilisi"); შეკვეთა:160, მიტანა:0, სულ:160*/

/* მონაცემების შეცვლა
const isMember = false;
const price = 25;
const quantity = 3;
const city = ("Tbilisi");
შეკვეთა:75, მიტანა:7, სულ:82
*/

/* მონაცემების შეცვლა
const isMember = true;
const price = 80;
const quantity = 3;
const city = ("Batumi"); შეკვეთა:240, მიტანა:0, სულ:240
*/

/*მონაცემების შეცვლა
const isMember = true;
const price = 55;
const quantity = 2;
const city = ("Tbilisi") შეკვეთა:110, მიტანა:0, სულ:110
*/

/* შეცდომა const city = (Tbilisi);
             ^

ReferenceError: Tbilisi is not defined" 
გამოსწორება: const city = ("Tbilisi");
 */

