const age = prompt ('Enter your age');
if ((age >= 0 && age < 5 || age >= 65 && age <100)) {
  console.log ('Free')
} else if (age >= 5 && age < 10) {
  console.log ('$10')
} else if (age >= 10 && age < 65) {

  console.log ('$20')

} else {

  console.log ('Invalid age')

}