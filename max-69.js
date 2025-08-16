var maximum69Number = function(num) {
  const s = String(num).split("");
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '6') { 
      s[i] = '9';
      break;           // flip only once
    }
  }
  return Number(s.join(""));
};
    