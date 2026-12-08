function isIsomorphic(s: string, t: string): boolean {
 const hashS2T = {};
 const hashT2S = {};

 if(s.length !== t.length){
    return false;
 }

 for(let i =0; i<s.length ; i++){
    const charS = s[i];
    const charT = s[t];

    if(hashS2T[charS] && hashS2T[charS] !== charT){
        return false;
    }
    if(hashT2S[charT] && hashT2S[charT] !== charS ){
        return false;
    }


    hashS2T[charS] = charT;
    hashT2S[charT] = charS;
 }

 return true;



};