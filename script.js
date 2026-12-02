const bikes = [
  { name: 'Trail Blazer', pricePerHour: 12, available: true },
  { name: 'City Cruiser', pricePerHour: 6, available: true },
  { name: 'Speedster', pricePerHour: 15, available: false },
  { name: 'Folding Fox', pricePerHour: 5, available: false },
  { name: 'Mountain King', pricePerHour: 9, available: true },
];

// 1.we will declare the sheapest price 
// 2.loop through the array of the objects for the price 
// 3. return the cheapest price name 
let sheapestPrice = 10000;
let index = 0;

function findCheapestBike(bikes) {
    for (let i = 0; i < bikes.length; i++) {
      if ((bikes[i].pricePerHour < sheapestPrice) && (bikes[i].available)) {
          sheapestPrice = bikes[i].pricePerHour
      }
      if (bikes[i].pricePerHour === sheapestPrice) {
        index = i;
      }
      
    }
    
    return bikes[index].name;
    
 }

console.log(findCheapestBike(bikes));
