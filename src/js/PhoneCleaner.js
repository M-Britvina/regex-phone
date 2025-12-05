export default class PhoneCleaner {

    clean(phone) {
        let number = phone.replace(/\D/g, '');
        
        if (/^[8||7]\d{10}$/.test(number)) {
            return number.replace(/^[8||7]/,'+7');
        }
        else    if (/^\d{11,}$/.test(number)) {
            return '+' + number;
        }

        return number;
    }

}
