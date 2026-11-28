class BasicUtils {
    async nameGenerator() {
        const characters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const length = Math.floor(Math.random() * 6) + 5; // Random length between 5 and 10
        let result = '';
        for (let i = 0; i < length; i++) {
            const randomIndex = Math.floor(Math.random() * characters.length);
            result += characters.charAt(randomIndex);
        }
        return result;
    }
    async numberGenerator() {
        const areaCodes = ['17', '18', '19', '15', '16', '13', '14'];
        const randomAreaCodeIndex = Math.floor(Math.random() * areaCodes.length);
        const areaCode = areaCodes[randomAreaCodeIndex];
        const randomNumber = Math.floor(10000000 + Math.random() * 90000000); // Generates an 8-digit random number
        return areaCode + randomNumber;
    }
    async emailGenerator() {
        const domains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'aol.com', 'icloud.com'];
        const randomDomainIndex = Math.floor(Math.random() * domains.length);
        const domain = domains[randomDomainIndex];
        const usernameLength = Math.floor(Math.random() * 10) + 5; // Random length between 5 and 15
        let username = '';
        const characters = 'abcdefghijklmnopqrstuvwxyz0123456789';
        for (let i = 0; i < usernameLength; i++) {
            const randomIndex = Math.floor(Math.random() * characters.length);
            username += characters.charAt(randomIndex);
        }
        return `${username}@${domain}`;
    }
    async addressGenerator() {
        const countries = [
            'Bangladesh', 'India', 'Pakistan', 'Germany', 'France',
            'United States', 'United Kingdom', 'Canada', 'Australia',
            'Japan', 'Brazil', 'Italy', 'Spain', 'Netherlands'
        ];
        return countries[Math.floor(Math.random() * countries.length)];
    }
}
export default BasicUtils;