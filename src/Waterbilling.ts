interface WaterBilling {
    name: string;
    address: string;
    accountNumber: string;
    meterReadingDate: Date;
    previousReading: number;
    currentReading: number;
    consumption: number;
    ratePerUnit: number;
    totalAmountDue: number;
    dueDate: Date;

}