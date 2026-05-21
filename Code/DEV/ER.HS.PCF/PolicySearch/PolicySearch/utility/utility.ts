import { IPolicySearchConfiguration } from "../componentproperties/IPolicySearch";
import { MESSAGES } from "../constants/messages";

export function formatDate(date?: Date): string {
    if (!date || isNaN(date.getTime())) {
        return '';
    }

    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();

    return `${month}/${day}/${year}`;
}

export function parsePolicySearchConfiguration(input: string): IPolicySearchConfiguration | null {
    if (!input) {
        return null;
    }
    let cleanedInput = input.trim();

    if (cleanedInput.startsWith('""') && cleanedInput.endsWith('""')) {
        cleanedInput = cleanedInput.slice(1, -1);
    }

    cleanedInput = cleanedInput.replace(/^'|'$/g, '"');

    try {
        const config: IPolicySearchConfiguration = JSON.parse(cleanedInput) as IPolicySearchConfiguration;
        return config;
    } catch (error) {
        console.log(MESSAGES.parsePolicySearchConfiguration, error);
        return null;
    }
}

export function isValidGUID(input: string): boolean {

    const guidPattern = /^[{]?[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}[}]?$/;
    return guidPattern.test(input);
};