
function onlyCharacter(str) {
    if (typeof str !== 'string') {
        return "Invalid";
    }


    return str.replace(/\s+/g, "").toUpperCase();

}
const char = onlyCharacter('45')
console.log(char)