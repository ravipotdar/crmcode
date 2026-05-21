import { ISearchConfiguration } from "../componentproperties/ICometAccountSearch";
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

export function parseSearchConfiguration(input: string): ISearchConfiguration | null {
    if (!input) {
        return null;
    }
    let cleanedInput = input.trim();

    if (cleanedInput.startsWith('""') && cleanedInput.endsWith('""')) {
        cleanedInput = cleanedInput.slice(1, -1);
    }

    cleanedInput = cleanedInput.replace(/^'|'$/g, '"');

    try {
        const config: ISearchConfiguration = JSON.parse(cleanedInput) as ISearchConfiguration;
        return config;
    } catch (error) {
        console.log(MESSAGES.parsePolicySearchConfiguration, error);
        return null;
    }
}

export function Delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
}