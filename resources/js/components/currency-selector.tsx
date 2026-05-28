import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const CURRENCIES = [
    { code: 'USD', label: 'USD — US Dollar' },
    { code: 'EUR', label: 'EUR — Euro' },
    { code: 'GBP', label: 'GBP — British Pound' },
    { code: 'PHP', label: 'PHP — Philippine Peso' },
    { code: 'AUD', label: 'AUD — Australian Dollar' },
    { code: 'CAD', label: 'CAD — Canadian Dollar' },
    { code: 'SGD', label: 'SGD — Singapore Dollar' },
    { code: 'JPY', label: 'JPY — Japanese Yen' },
];

type Props = {
    value: string;
    onChange: (value: string) => void;
    name?: string;
};

export default function CurrencySelector({ value, onChange, name = 'currency' }: Props) {
    return (
        <Select value={value} onValueChange={onChange} name={name}>
            <SelectTrigger>
                <SelectValue placeholder="Select currency" />
            </SelectTrigger>
            <SelectContent>
                {CURRENCIES.map((c) => (
                    <SelectItem key={c.code} value={c.code}>
                        {c.label}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}
