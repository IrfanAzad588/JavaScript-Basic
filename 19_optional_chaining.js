// Optional Chaining***************
console.log("*****Optional Chaining*****");
const user_5 = {
  profile: {
    address: {
      city: "Dhaka",
    },
  },
};
console.log(user_5.profile?.address?.city);
console.log(user_5.profile?.phone?.number);
