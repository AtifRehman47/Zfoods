let Total = 0;
let ul = document.querySelector('.ItmList');
let TotalPrices = 0
let orders = []


function add(itmName,price) {

           document.querySelector('#selectedItemPage').style.display = 'block'                   

//                 Total ++
//                 TotalPrices += price

                orders.push(`${itmName} - ${price}`)

             let li = document.createElement('li')
             li.style.listStyle = 'none'
             li.style.padding = '5px'
             li.innerHTML = `${itmName}-${price} <button class ='remove'>Remove</button>`   
             li.setAttribute('data-price',price) 
             ul.append(li)  

             updateTotals()
             
             let totalItmCount = document.querySelector('.totalItmCount').innerHTML = Total
             let totalbill = document.querySelector('.totalbill').innerHTML = `${TotalPrices}`

             li.querySelector('.remove').addEventListener('click',()=>{
                   remove(li)     

             })
}

function remove(liElements) {
        
           let price = parseInt(liElements.getAttribute('data-price'));
           let ItemName = liElements.innerText.split('-')[0].trim()
           let Itemtext = `${ItemName} - ${price}`
                          
           liElements.remove()     

           orders = orders.filter(itm => itm !== Itemtext)
           console.log(orders);

           updateTotals()
           
}

// final orders 

function final() {
           let message = '*Your Order*:\n\n';
           
           orders.forEach((odr)=>{
                  message += `${odr}\n`            
           });

           message += `\n *TotalItems:*${Total}`
           message += `\n *TotalBill:*${TotalPrices}`
          message += `\n\nPlease share your delivery address here.?`;

           let encodedMessage = encodeURIComponent(message);

           let Phone = '923020252321';

           let WhatsAppUrl = `https://wa.me/${Phone}?text=${encodedMessage}`;

           window.open(WhatsAppUrl,'_blank')
}


// update orders 

function updateTotals() {
       Total = orders.length;
        TotalPrices = orders.reduce((sum,itm)=>{
             let Price = parseInt(itm.split('-')[1].trim())       
             return sum + Price         
        },0);
        
        document.querySelector('.totalItmCount').innerHTML = Total;
        document.querySelector('.totalbill').innerHTML = TotalPrices;
}