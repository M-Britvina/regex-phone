import PhoneCleaner from "../PhoneCleaner";

test.each([
    ["8 (927) 000-00-00", "+79270000000"],
    ["+7 960 000 00 00", "+79600000000"],
    ["+86 000 000 0000", "+860000000000"],
    ["88-88-88", "888888"],
])(
    ('testing PhoneCleaner.clean()'),
    (phone, expected) => {
        const result = new PhoneCleaner().clean(phone);

        expect(result).toEqual(expected);
    }
);
