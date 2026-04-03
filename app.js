// // let A = +prompt("Birinchi sonni kiritng:");

// // let B = +prompt("Ikkinchi sonni kiriting: ");

// // let rest = (A > B && B) || B;

// // console.log(rest);

// // let A = 10;

// // let B = 9;

// // let rest = (A < B && B) || B;

// // console.log(rest);

// // const avto = {
// //   name: "Bmw",
// //   year: "2025",
// //   color: ["black", "white"],
// //   price: 225_000_000_000_000,
// // };

// // const avto2 = {
// //   name: "Cobalt",
// //   year: "2024",
// //   price: 480,
// // };

// // console.log(avto, avto2);

// // let users = [
// //   {
// //     id: 1,
// //     name: "Diyorbek",
// //     grade: 5,
// //     money: 20000,
// //   },
// //   {
// //     id: 2,
// //     name: "Umidjon",
// //     grade: 2.1,
// //     money: 60000,
// //   },
// //   {
// //     id: 3,
// //     name: "Omadbek",
// //     grade: 4,
// //     money: 150000,
// //   },
// //   {
// //     id: 4,
// //     name: "Abdulloh",
// //     grade: 3.1,
// //     money: 1_000_000,
// //   },
// // ];

// // function GetHisob(usersArry) {
// //   const middle = {
// //     alMoney: 0,
// //     middleGreate: 0,
// //   };
// //   usersArry.forEach((user) => {
// //     middle.alMoney += user.money;
// //     middle.middleGreate += user.grade;
// //   });

// //   const average = Math.floor(middle.middleGreate / usersArry.length);

// //   return {
// //     jamiPul: middle.alMoney,
// //     ortachaBaho: average,
// //   };
// // }

// // console.log(GetHisob(users));

// // >================================================

// //  vazifa

// //  1-Masala. yuqoridagi products arrayini eng qimmat productini toping ya'ni function yozing unda shu turdagi array berilsa eng qimatini bizga qaytarsin.

// // const products = [
// //   { id: 1, name: "Phone", price: 500, category: "electronics" },
// //   { id: 2, name: "Laptop", price: 1200, category: "electronics" },
// //   { id: 3, name: "T-shirt", price: 25, category: "clothes" },
// //   { id: 4, name: "Jeans", price: 60, category: "clothes" },
// //   { id: 5, name: "Sneakers", price: 80, category: "shoes" },
// //   { id: 6, name: "Watch", price: 150, category: "accessories" },
// //   { id: 7, name: "Backpack", price: 40, category: "bags" },
// //   { id: 8, name: "Tablet", price: 300, category: "electronics" },
// //   { id: 9, name: "Jacket", price: 100, category: "clothes" },
// //   { id: 10, name: "Headphones", price: 70, category: "electronics" },
// // ];

// // function Getmostexpensive(arr) {
// //   let engQimmat = arr[0];
// //   arr.forEach((num) => {
// //     if (num.price > engQimmat.price) {
// //       engQimmat = num;
// //     }
// //   });

// //   return engQimmat;
// // }

// // const rest = Getmostexpensive(products);

// // console.log(rest);

// // >=========================================================================

// //2-masala
// // Faqat  category ni filter qilish functuon tuzing u bizga shu turdagi arrayni berilgan kategory boyicha filter qilb bersin
// //  function argument sifatida array va qaysi kategory boyicha  filter qilinishi kerekligi aytiladi shu boyicha filterlangan yangi array qaytarsin.

// // const products = [
// //   { id: 1, name: "Phone", price: 500, category: "electronics" },
// //   { id: 2, name: "Laptop", price: 1200, category: "electronics" },
// //   { id: 3, name: "T-shirt", price: 25, category: "clothes" },
// //   { id: 4, name: "Jeans", price: 60, category: "clothes" },
// //   { id: 5, name: "Sneakers", price: 80, category: "shoes" },
// //   { id: 6, name: "Watch", price: 150, category: "accessories" },
// //   { id: 7, name: "Backpack", price: 40, category: "bags" },
// //   { id: 8, name: "Tablet", price: 300, category: "electronics" },
// //   { id: 9, name: "Jacket", price: 100, category: "clothes" },
// //   { id: 10, name: "Headphones", price: 70, category: "electronics" },
// // ];

// // function filterByCategory(arr, categoryName) {
// //   const natija = arr.filter((item) => {
// //     return item.category === categoryName;
// //   });

// //   return natija;
// // }
// // const clothes = filterByCategory(products, "clothes");
// // console.log("Kiyimlar:", clothes);

// // const electronics = filterByCategory(products, "electronics");
// // console.log("Elektronika:", electronics);

// // >===========================================================================

// //3 masala
// // function tuzing u yuqoridagi arrayni argument sifatida qabul qiladi va barcha pricelarni hisoblab berisin

// const products = [
//   { id: 1, name: "Phone", price: 500, category: "electronics" },
//   { id: 2, name: "Laptop", price: 1200, category: "electronics" },
//   { id: 3, name: "T-shirt", price: 25, category: "clothes" },
//   { id: 4, name: "Jeans", price: 60, category: "clothes" },
//   { id: 5, name: "Sneakers", price: 80, category: "shoes" },
//   { id: 6, name: "Watch", price: 150, category: "accessories" },
//   { id: 7, name: "Backpack", price: 40, category: "bags" },
//   { id: 8, name: "Tablet", price: 300, category: "electronics" },
//   { id: 9, name: "Jacket", price: 100, category: "clothes" },
//   { id: 10, name: "Headphones", price: 70, category: "electronics" },
// ];

// function barchaNarxlarniHisobla(arr) {
//   let yigindi = 0;

//   arr.forEach((item) => {
//     yigindi += item.price;
//   });

//   return yigindi;
// }

// console.log(barchaNarxlarniHisobla(products));

// // >=========================================================================

//4-masala yangi mahsulot qoshish
// function tuzing unga yuqoridagi kabi array va yangi mahsulot object korinishida beriladi uni arrayga qoshish bunda objectimizda
// id bolmaydi idni qolda qoshasz va id mantiqan togri bolsin id array ichidagi biror elementda takrorlanib qolmasligi kere har qanday holatda ham.

// const products = [
//   { id: 1, name: "Phone", price: 500, category: "electronics" },
//   { id: 2, name: "Laptop", price: 1200, category: "electronics" },
//   { id: 3, name: "T-shirt", price: 25, category: "clothes" },
//   { id: 4, name: "Jeans", price: 60, category: "clothes" },
//   { id: 5, name: "Sneakers", price: 80, category: "shoes" },
//   { id: 6, name: "Watch", price: 150, category: "accessories" },
//   { id: 7, name: "Backpack", price: 40, category: "bags" },
//   { id: 8, name: "Tablet", price: 300, category: "electronics" },
//   { id: 9, name: "Jacket", price: 100, category: "clothes" },
//   { id: 10, name: "Headphones", price: 70, category: "electronics" },
// ];

// function addNewProduct(array, newItem) {
//   const maxId =
//     array.length > 0 ? Math.max(...array.map((item) => item.id)) : 0;

//   const productWithId = {
//     id: maxId + 1,
//     ...newItem,
//   };

//   return [...array, productWithId];
// }

// const newArrival = {
//   name: "Wireless Mouse",
//   price: 25,
//   category: "electronics",
// };
// const updatedProducts = addNewProduct(products, newArrival);

// console.log(updatedProducts[updatedProducts.length - 1]);

// >===============================================================

//5-masala
// functon tuzing unga yuqoridagi kabi array beriladi function maqsadi  mahsulotga chegirma berish qancha chegirma berish ham argument sifatida berilsin

// const products = [
//   { id: 1, name: "Phone", price: 500, category: "electronics" },
//   { id: 2, name: "Laptop", price: 1200, category: "electronics" },
//   { id: 3, name: "T-shirt", price: 25, category: "clothes" },
//   { id: 4, name: "Jeans", price: 60, category: "clothes" },
//   { id: 5, name: "Sneakers", price: 80, category: "shoes" },
//   { id: 6, name: "Watch", price: 150, category: "accessories" },
//   { id: 7, name: "Backpack", price: 40, category: "bags" },
//   { id: 8, name: "Tablet", price: 300, category: "electronics" },
//   { id: 9, name: "Jacket", price: 100, category: "clothes" },
//   { id: 10, name: "Headphones", price: 70, category: "electronics" },
// ];

// function chipDiscount(arr, precent) {
//   return arr.map((item) => {
//     const discount = (item.price * precent) / 100;
//     const newPrice = item.price - discount;

//     return {
//       ...item,
//       price: newPrice,
//     };
//   });
// }

// const discountedProducts = chipDiscount(products, 20);

// console.log(discountedProducts);

// >=====================================================================

//6-masala
// function tuzing unda yuqoridagi array kabi arraylarni faqat nameni bitta array qilib beradigan function yozing

// const products = [
//   { id: 1, name: "Phone", price: 500, category: "electronics" },
//   { id: 2, name: "Laptop", price: 1200, category: "electronics" },
//   { id: 3, name: "T-shirt", price: 25, category: "clothes" },
//   { id: 4, name: "Jeans", price: 60, category: "clothes" },
//   { id: 5, name: "Sneakers", price: 80, category: "shoes" },
//   { id: 6, name: "Watch", price: 150, category: "accessories" },
//   { id: 7, name: "Backpack", price: 40, category: "bags" },
//   { id: 8, name: "Tablet", price: 300, category: "electronics" },
//   { id: 9, name: "Jacket", price: 100, category: "clothes" },
//   { id: 10, name: "Headphones", price: 70, category: "electronics" },
// ];

// function getProductName(arr) {
//   return arr.map((str) => str.name);
// }

// console.log(getProductName(products));

// >================================================================================

// 7-masala
// function  yozing unda yuqoridagi arrayni argument sifatida bering va bizga active userlarni ajratib bersin

// const users = [
//   { id: 1, name: "Ali", age: 22, isActive: true, role: "user" },
//   { id: 2, name: "Vali", age: 25, isActive: false, role: "admin" },
//   { id: 3, name: "Sardor", age: 19, isActive: true, role: "user" },
//   { id: 4, name: "Madina", age: 28, isActive: true, role: "manager" },
//   { id: 5, name: "Aziza", age: 21, isActive: false, role: "user" },
//   { id: 6, name: "Jasur", age: 30, isActive: true, role: "admin" },
//   { id: 7, name: "Dilshod", age: 24, isActive: false, role: "user" },
//   { id: 8, name: "Malika", age: 27, isActive: true, role: "manager" },
//   { id: 9, name: "Bekzod", age: 23, isActive: true, role: "user" },
//   { id: 10, name: "Shahnoza", age: 26, isActive: false, role: "user" },
// ];

// function getActive(arr) {
//   return arr.filter((str) => str.isActive === true);
// }

// console.log(getActive(users));

// >==================================================================

// 8-masala
// function yozing unda yuqoridagi arrayni argument sifatida bering  bizga eng yoshi katta userni topib bersin  bunda filter va sortdan foydalaniladi

// const users = [
//   { id: 1, name: "Ali", age: 22, isActive: true, role: "user" },
//   { id: 2, name: "Vali", age: 25, isActive: false, role: "admin" },
//   { id: 3, name: "Sardor", age: 19, isActive: true, role: "user" },
//   { id: 4, name: "Madina", age: 28, isActive: true, role: "manager" },
//   { id: 5, name: "Aziza", age: 21, isActive: false, role: "user" },
//   { id: 6, name: "Jasur", age: 30, isActive: true, role: "admin" },
//   { id: 7, name: "Dilshod", age: 24, isActive: false, role: "user" },
//   { id: 8, name: "Malika", age: 27, isActive: true, role: "manager" },
//   { id: 9, name: "Bekzod", age: 23, isActive: true, role: "user" },
//   { id: 10, name: "Shahnoza", age: 26, isActive: false, role: "user" },
// ];

// function getOldestUser(array) {
//   const sortedUsers = array.sort((a, b) => b.age - a.age);

//   const maxAge = sortedUsers[0].age;

//   return sortedUsers.filter((user) => user.age === maxAge);
// }

// const oldestUsers = getOldestUser(users);

// console.log(oldestUsers);

//==================================================================================

//9-masala
// function yozing unda yuqoridagi arrayni argument sifatida bering Barcha userlarni isActive: true qilish (map)

// const users = [
//   { id: 1, name: "Ali", age: 22, isActive: true, role: "user" },
//   { id: 2, name: "Vali", age: 25, isActive: false, role: "admin" },
//   { id: 3, name: "Sardor", age: 19, isActive: true, role: "user" },
//   { id: 4, name: "Madina", age: 28, isActive: true, role: "manager" },
//   { id: 5, name: "Aziza", age: 21, isActive: false, role: "user" },
//   { id: 6, name: "Jasur", age: 30, isActive: true, role: "admin" },
//   { id: 7, name: "Dilshod", age: 24, isActive: false, role: "user" },
//   { id: 8, name: "Malika", age: 27, isActive: true, role: "manager" },
//   { id: 9, name: "Bekzod", age: 23, isActive: true, role: "user" },
//   { id: 10, name: "Shahnoza", age: 26, isActive: false, role: "user" },
// ];

// function makeAllUsersActive(array) {
//   return array.map((user) => {
//     return {
//       ...user,
//       isActive: true,
//     };
//   });
// }
// const activatedUsers = makeAllUsersActive(users);

// console.log(activatedUsers);

// >================================================================

//10-masla function yozing u yangi user qoshib bersin

// const users = [
//   { id: 1, name: "Ali", age: 22, isActive: true, role: "user" },
//   { id: 2, name: "Vali", age: 25, isActive: false, role: "admin" },
//   { id: 3, name: "Sardor", age: 19, isActive: true, role: "user" },
//   { id: 4, name: "Madina", age: 28, isActive: true, role: "manager" },
//   { id: 5, name: "Aziza", age: 21, isActive: false, role: "user" },
//   { id: 6, name: "Jasur", age: 30, isActive: true, role: "admin" },
//   { id: 7, name: "Dilshod", age: 24, isActive: false, role: "user" },
//   { id: 8, name: "Malika", age: 27, isActive: true, role: "manager" },
//   { id: 9, name: "Bekzod", age: 23, isActive: true, role: "user" },
//   { id: 10, name: "Shahnoza", age: 26, isActive: false, role: "user" },
// ];

// function addUser(array, newUser) {
//   return [...array, newUser];
// }

// const newPerson = {
//   id: 11,
//   name: "Otabek",
//   age: 25,
//   isActive: true,
//   role: "user",
// };

// const updatedUsers = addUser(users, newPerson);

// console.log(updatedUsers[updatedUsers.length - 1]);

// the end
