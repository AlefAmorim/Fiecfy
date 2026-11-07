export function verifyPassword(password, objConditions) {
  const regExrUpperCase = /[A-Z]{1,}/;
  const regExrLowerCase = /[a-z]{1,}/;
  const regExrNumber = /[0-9]{1,}/;
  const regExrSpecialChars = /([\W_]{1,})/;

  
  if(!password) return objConditions;
  
  objConditions['0'] = password.match(regExrLowerCase) && password.match(regExrUpperCase);
  
  objConditions['1'] = password.match(regExrNumber) && password.match(regExrSpecialChars);

  objConditions['2'] = password.length >= 8;

  return objConditions;
}