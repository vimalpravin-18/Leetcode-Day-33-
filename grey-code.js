var grayCode = function(n) {
    let res = [];
    let total = 1 << n;   // 2^n
    for (let i = 0; i < total; i++) {
        res.push(i ^ (i >> 1));
    }
    return res;
};
